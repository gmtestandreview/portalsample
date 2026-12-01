'use client';
import { n as e, o as t, t as n } from './rolldown-runtime-DDwgbJsN.js';
import { g as r, v as i, y as a } from './react-runtime-CRRwjgl8.js';
var o = n((e, t) => {
  var n;
  (function () {
    var e = {}.hasOwnProperty;
    function r() {
      for (var e = ``, t = 0; t < arguments.length; t++) {
        var n = arguments[t];
        n && (e = a(e, i(n)));
      }
      return e;
    }
    function i(t) {
      if (typeof t == `string` || typeof t == `number`) return t;
      if (typeof t != `object`) return ``;
      if (Array.isArray(t)) return r.apply(null, t);
      if (
        t.toString !== Object.prototype.toString &&
        !t.toString.toString().includes(`[native code]`)
      )
        return t.toString();
      var n = ``;
      for (var i in t) e.call(t, i) && t[i] && (n = a(n, i));
      return n;
    }
    function a(e, t) {
      return t ? (e ? e + ` ` + t : e + t) : e;
    }
    t !== void 0 && t.exports
      ? ((r.default = r), (t.exports = r))
      : typeof n == `function` && typeof n.amd == `object` && n.amd
        ? n(`classnames`, [], function () {
            return r;
          })
        : (window.classNames = r);
  })();
});
function s() {
  return (
    (s = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
          }
          return e;
        }),
    s.apply(null, arguments)
  );
}
function c(e, t) {
  if (e == null) return {};
  var n = {};
  for (var r in e)
    if ({}.hasOwnProperty.call(e, r)) {
      if (t.indexOf(r) !== -1) continue;
      n[r] = e[r];
    }
  return n;
}
var l = n((e, t) => {
  t.exports = function (e, t, n, r, i, a, o, s) {
    if (!e) {
      var c;
      if (t === void 0)
        c = Error(
          `Minified exception occurred; use the non-minified dev environment for the full error message and additional helpful warnings.`,
        );
      else {
        var l = [n, r, i, a, o, s],
          u = 0;
        ((c = Error(
          t.replace(/%s/g, function () {
            return l[u++];
          }),
        )),
          (c.name = `Invariant Violation`));
      }
      throw ((c.framesToPop = 1), c);
    }
  };
});
function u(e) {
  return `default` + e.charAt(0).toUpperCase() + e.substr(1);
}
function d() {
  return (d = e(() => {
    l();
  }))();
}
function f(e) {
  var t = p(e, `string`);
  return typeof t == `symbol` ? t : String(t);
}
function p(e, t) {
  if (typeof e != `object` || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t || `default`);
    if (typeof r != `object`) return r;
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
function m(e, t, n) {
  var r = (0, g.useRef)(e !== void 0),
    i = (0, g.useState)(t),
    a = i[0],
    o = i[1],
    s = e !== void 0,
    c = r.current;
  return (
    (r.current = s),
    !s && c && a !== t && o(t),
    [
      s ? e : a,
      (0, g.useCallback)(
        function (e) {
          var t = [...arguments].slice(1);
          (n && n.apply(void 0, [e].concat(t)), o(e));
        },
        [n],
      ),
    ]
  );
}
function h(e, t) {
  return Object.keys(t).reduce(function (n, r) {
    var i,
      a = n,
      o = a[u(r)],
      l = a[r],
      d = c(a, [u(r), r].map(f)),
      p = t[r],
      h = m(l, o, e[p]),
      g = h[0],
      _ = h[1];
    return s({}, d, ((i = {}), (i[r] = g), (i[p] = _), i));
  }, e);
}
var g;
function _() {
  return (_ = e(() => {
    ((g = a()), d());
  }))();
}
function v(e, t) {
  return (
    (v = Object.setPrototypeOf
      ? Object.setPrototypeOf.bind()
      : function (e, t) {
          return ((e.__proto__ = t), e);
        }),
    v(e, t)
  );
}
function y(e, t) {
  ((e.prototype = Object.create(t.prototype)),
    (e.prototype.constructor = e),
    v(e, t));
}
function b() {
  return (b = e(() => {}))();
}
function x() {
  return (x = e(() => {}))();
}
function S() {
  return (S = e(() => {
    (a(), x(), l(), d());
  }))();
}
function C() {
  return (C = e(() => {
    (_(), S());
  }))();
}
function w(e, t) {
  let { prefixes: n } = (0, k.useContext)(A);
  return e || n[t] || t;
}
function T() {
  let { breakpoints: e } = (0, k.useContext)(A);
  return e;
}
function E() {
  let { minBreakpoint: e } = (0, k.useContext)(A);
  return e;
}
function D() {
  let { dir: e } = (0, k.useContext)(A);
  return e === `rtl`;
}
var O, k, ee, A, j, M;
function N() {
  return (N = e(() => {
    ((O = t(a())),
      (k = a()),
      r(),
      (ee = [`xxl`, `xl`, `lg`, `md`, `sm`, `xs`]),
      (A = O.createContext({
        prefixes: {},
        breakpoints: ee,
        minBreakpoint: `xs`,
      })),
      ({ Consumer: j, Provider: M } = A));
  }))();
}
function te(e) {
  return (e && e.ownerDocument) || document;
}
function ne(e) {
  var t = te(e);
  return (t && t.defaultView) || window;
}
function P() {
  return (P = e(() => {}))();
}
function re(e, t) {
  return ne(e).getComputedStyle(e, t);
}
function ie() {
  return (ie = e(() => {
    P();
  }))();
}
function F(e) {
  return e.replace(I, `-$1`).toLowerCase();
}
var I;
function L() {
  return (L = e(() => {
    I = /([A-Z])/g;
  }))();
}
function R(e) {
  return F(e).replace(ae, `-ms-`);
}
var ae;
function oe() {
  return (oe = e(() => {
    (L(), (ae = /^ms-/));
  }))();
}
function se(e) {
  return !!(e && ce.test(e));
}
var ce;
function le() {
  return (le = e(() => {
    ce =
      /^((translate|rotate|scale)(X|Y|Z|3d)?|matrix(3d)?|perspective|skew(X|Y)?)$/i;
  }))();
}
function z(e, t) {
  var n = ``,
    r = ``;
  if (typeof t == `string`)
    return e.style.getPropertyValue(R(t)) || re(e).getPropertyValue(R(t));
  (Object.keys(t).forEach(function (i) {
    var a = t[i];
    !a && a !== 0
      ? e.style.removeProperty(R(i))
      : se(i)
        ? (r += i + `(` + a + `) `)
        : (n += R(i) + `: ` + a + `;`);
  }),
    r && (n += `transform: ` + r + `;`),
    (e.style.cssText += `;` + n));
}
function B() {
  return (B = e(() => {
    (ie(), oe(), le());
  }))();
}
var ue = n((e, t) => {
    t.exports = `SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED`;
  }),
  de = n((e, t) => {
    var n = ue();
    function r() {}
    function i() {}
    ((i.resetWarningCache = r),
      (t.exports = function () {
        function e(e, t, r, i, a, o) {
          if (o !== n) {
            var s = Error(
              'Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types',
            );
            throw ((s.name = `Invariant Violation`), s);
          }
        }
        e.isRequired = e;
        function t() {
          return e;
        }
        var a = {
          array: e,
          bigint: e,
          bool: e,
          func: e,
          number: e,
          object: e,
          string: e,
          symbol: e,
          any: e,
          arrayOf: t,
          element: e,
          elementType: e,
          instanceOf: t,
          node: e,
          objectOf: t,
          oneOf: t,
          oneOfType: t,
          shape: t,
          exact: t,
          checkPropTypes: i,
          resetWarningCache: r,
        };
        return ((a.PropTypes = a), a);
      }));
  }),
  fe = n((e, t) => {
    t.exports = de()();
  }),
  V;
function pe() {
  return (pe = e(() => {
    V = { disabled: !1 };
  }))();
}
var me, he;
function ge() {
  return (ge = e(() => {
    ((me = t(a())), (he = me.createContext(null)));
  }))();
}
var _e;
function ve() {
  return (ve = e(() => {
    _e = function (e) {
      return e.scrollTop;
    };
  }))();
}
function ye() {}
var be, xe, Se, Ce, we, Te, Ee, De;
function Oe() {
  return (Oe = e(() => {
    (b(),
      (be = t(a())),
      (xe = t(i())),
      pe(),
      ge(),
      ve(),
      (Se = `unmounted`),
      (Ce = `exited`),
      (we = `entering`),
      (Te = `entered`),
      (Ee = `exiting`),
      (De = (function (e) {
        y(t, e);
        function t(t, n) {
          var r = e.call(this, t, n) || this,
            i = n,
            a = i && !i.isMounting ? t.enter : t.appear,
            o;
          return (
            (r.appearStatus = null),
            t.in
              ? a
                ? ((o = Ce), (r.appearStatus = we))
                : (o = Te)
              : (o = t.unmountOnExit || t.mountOnEnter ? Se : Ce),
            (r.state = { status: o }),
            (r.nextCallback = null),
            r
          );
        }
        t.getDerivedStateFromProps = function (e, t) {
          return e.in && t.status === `unmounted` ? { status: Ce } : null;
        };
        var n = t.prototype;
        return (
          (n.componentDidMount = function () {
            this.updateStatus(!0, this.appearStatus);
          }),
          (n.componentDidUpdate = function (e) {
            var t = null;
            if (e !== this.props) {
              var n = this.state.status;
              this.props.in
                ? n !== `entering` && n !== `entered` && (t = we)
                : (n === `entering` || n === `entered`) && (t = Ee);
            }
            this.updateStatus(!1, t);
          }),
          (n.componentWillUnmount = function () {
            this.cancelNextCallback();
          }),
          (n.getTimeouts = function () {
            var e = this.props.timeout,
              t = (n = r = e),
              n,
              r;
            return (
              e != null &&
                typeof e != `number` &&
                ((t = e.exit),
                (n = e.enter),
                (r = e.appear === void 0 ? n : e.appear)),
              { exit: t, enter: n, appear: r }
            );
          }),
          (n.updateStatus = function (e, t) {
            if ((e === void 0 && (e = !1), t !== null)) {
              if ((this.cancelNextCallback(), t === `entering`)) {
                if (this.props.unmountOnExit || this.props.mountOnEnter) {
                  var n = this.props.nodeRef
                    ? this.props.nodeRef.current
                    : xe.default.findDOMNode(this);
                  n && _e(n);
                }
                this.performEnter(e);
              } else this.performExit();
            } else
              this.props.unmountOnExit &&
                this.state.status === `exited` &&
                this.setState({ status: Se });
          }),
          (n.performEnter = function (e) {
            var t = this,
              n = this.props.enter,
              r = this.context ? this.context.isMounting : e,
              i = this.props.nodeRef ? [r] : [xe.default.findDOMNode(this), r],
              a = i[0],
              o = i[1],
              s = this.getTimeouts(),
              c = r ? s.appear : s.enter;
            (!e && !n) || V.disabled
              ? this.safeSetState({ status: Te }, function () {
                  t.props.onEntered(a);
                })
              : (this.props.onEnter(a, o),
                this.safeSetState({ status: we }, function () {
                  (t.props.onEntering(a, o),
                    t.onTransitionEnd(c, function () {
                      t.safeSetState({ status: Te }, function () {
                        t.props.onEntered(a, o);
                      });
                    }));
                }));
          }),
          (n.performExit = function () {
            var e = this,
              t = this.props.exit,
              n = this.getTimeouts(),
              r = this.props.nodeRef ? void 0 : xe.default.findDOMNode(this);
            !t || V.disabled
              ? this.safeSetState({ status: Ce }, function () {
                  e.props.onExited(r);
                })
              : (this.props.onExit(r),
                this.safeSetState({ status: Ee }, function () {
                  (e.props.onExiting(r),
                    e.onTransitionEnd(n.exit, function () {
                      e.safeSetState({ status: Ce }, function () {
                        e.props.onExited(r);
                      });
                    }));
                }));
          }),
          (n.cancelNextCallback = function () {
            this.nextCallback !== null &&
              (this.nextCallback.cancel(), (this.nextCallback = null));
          }),
          (n.safeSetState = function (e, t) {
            ((t = this.setNextCallback(t)), this.setState(e, t));
          }),
          (n.setNextCallback = function (e) {
            var t = this,
              n = !0;
            return (
              (this.nextCallback = function (r) {
                n && ((n = !1), (t.nextCallback = null), e(r));
              }),
              (this.nextCallback.cancel = function () {
                n = !1;
              }),
              this.nextCallback
            );
          }),
          (n.onTransitionEnd = function (e, t) {
            this.setNextCallback(t);
            var n = this.props.nodeRef
                ? this.props.nodeRef.current
                : xe.default.findDOMNode(this),
              r = e == null && !this.props.addEndListener;
            if (!n || r) setTimeout(this.nextCallback, 0);
            else {
              if (this.props.addEndListener) {
                var i = this.props.nodeRef
                    ? [this.nextCallback]
                    : [n, this.nextCallback],
                  a = i[0],
                  o = i[1];
                this.props.addEndListener(a, o);
              }
              e != null && setTimeout(this.nextCallback, e);
            }
          }),
          (n.render = function () {
            var e = this.state.status;
            if (e === `unmounted`) return null;
            var t = this.props,
              n = t.children;
            (t.in,
              t.mountOnEnter,
              t.unmountOnExit,
              t.appear,
              t.enter,
              t.exit,
              t.timeout,
              t.addEndListener,
              t.onEnter,
              t.onEntering,
              t.onEntered,
              t.onExit,
              t.onExiting,
              t.onExited,
              t.nodeRef);
            var r = c(t, [
              `children`,
              `in`,
              `mountOnEnter`,
              `unmountOnExit`,
              `appear`,
              `enter`,
              `exit`,
              `timeout`,
              `addEndListener`,
              `onEnter`,
              `onEntering`,
              `onEntered`,
              `onExit`,
              `onExiting`,
              `onExited`,
              `nodeRef`,
            ]);
            return be.createElement(
              he.Provider,
              { value: null },
              typeof n == `function`
                ? n(e, r)
                : be.cloneElement(be.Children.only(n), r),
            );
          }),
          t
        );
      })(be.Component)),
      (De.contextType = he),
      (De.propTypes = {}),
      (De.defaultProps = {
        in: !1,
        mountOnEnter: !1,
        unmountOnExit: !1,
        appear: !1,
        enter: !0,
        exit: !0,
        onEnter: ye,
        onEntering: ye,
        onEntered: ye,
        onExit: ye,
        onExiting: ye,
        onExited: ye,
      }),
      (De.UNMOUNTED = Se),
      (De.EXITED = Ce),
      (De.ENTERING = we),
      (De.ENTERED = Te),
      (De.EXITING = Ee));
  }))();
}
function ke(e) {
  return e.code === `Escape` || e.keyCode === 27;
}
function Ae() {
  let e = `19.3.1`.split(`.`);
  return { major: +e[0], minor: +e[1], patch: +e[2] };
}
function je(e) {
  if (!e || typeof e == `function`) return null;
  let { major: t } = Ae();
  return t >= 19 ? e.props.ref : e.ref;
}
function Me() {
  return (Me = e(() => {
    a();
  }))();
}
var Ne;
function Pe() {
  return (Pe = e(() => {
    Ne = !!(
      typeof window < `u` &&
      window.document &&
      window.document.createElement
    );
  }))();
}
function Fe(e, t, n, r) {
  if (r && typeof r != `boolean` && !Le) {
    var i = r.once,
      a = r.capture,
      o = n;
    (!Le &&
      i &&
      ((o =
        n.__once ||
        function e(r) {
          (this.removeEventListener(t, e, a), n.call(this, r));
        }),
      (n.__once = o)),
      e.addEventListener(t, o, Ie ? r : a));
  }
  e.addEventListener(t, n, r);
}
var Ie, Le, Re;
function ze() {
  return (ze = e(() => {
    (Pe(), (Ie = !1), (Le = !1));
    try {
      ((Re = {
        get passive() {
          return (Ie = !0);
        },
        get once() {
          return (Le = Ie = !0);
        },
      }),
        Ne &&
          (window.addEventListener(`test`, Re, Re),
          window.removeEventListener(`test`, Re, !0)));
    } catch {}
  }))();
}
function Be(e, t, n, r) {
  var i = r && typeof r != `boolean` ? r.capture : r;
  (e.removeEventListener(t, n, i),
    n.__once && e.removeEventListener(t, n.__once, i));
}
function Ve() {
  return (Ve = e(() => {}))();
}
function He(e, t, n, r) {
  return (
    Fe(e, t, n, r),
    function () {
      Be(e, t, n, r);
    }
  );
}
function Ue() {
  return (Ue = e(() => {
    (ze(), Ve());
  }))();
}
function We(e, t, n, r) {
  if ((n === void 0 && (n = !1), r === void 0 && (r = !0), e)) {
    var i = document.createEvent(`HTMLEvents`);
    (i.initEvent(t, n, r), e.dispatchEvent(i));
  }
}
function Ge(e) {
  var t = z(e, `transitionDuration`) || ``,
    n = t.indexOf(`ms`) === -1 ? 1e3 : 1;
  return parseFloat(t) * n;
}
function Ke(e, t, n) {
  n === void 0 && (n = 5);
  var r = !1,
    i = setTimeout(function () {
      r || We(e, `transitionend`, !0);
    }, t + n),
    a = He(
      e,
      `transitionend`,
      function () {
        r = !0;
      },
      { once: !0 },
    );
  return function () {
    (clearTimeout(i), a());
  };
}
function qe(e, t, n, r) {
  n ??= Ge(e) || 0;
  var i = Ke(e, n, r),
    a = He(e, `transitionend`, t);
  return function () {
    (i(), a());
  };
}
function Je() {
  return (Je = e(() => {
    (B(), Ue());
  }))();
}
function Ye(e, t) {
  let n = z(e, t) || ``,
    r = n.indexOf(`ms`) === -1 ? 1e3 : 1;
  return parseFloat(n) * r;
}
function Xe(e, t) {
  let n = qe(
    e,
    (r) => {
      r.target === e && (n(), t(r));
    },
    Ye(e, `transitionDuration`) + Ye(e, `transitionDelay`),
  );
}
function Ze() {
  return (Ze = e(() => {
    (B(), Je());
  }))();
}
function Qe(...e) {
  return e
    .filter((e) => e != null)
    .reduce((e, t) => {
      if (typeof t != `function`)
        throw Error(
          `Invalid Argument Type, must only provide functions, undefined, or null.`,
        );
      return e === null
        ? t
        : function (...n) {
            (e.apply(this, n), t.apply(this, n));
          };
    }, null);
}
function $e() {
  return ($e = e(() => {}))();
}
function et(e) {
  e.offsetHeight;
}
function tt(e, t) {
  let n = it(e),
    r = it(t);
  return (e) => {
    (n && n(e), r && r(e));
  };
}
function nt(e, t) {
  return (0, rt.useMemo)(() => tt(e, t), [e, t]);
}
var rt, it;
function at() {
  return (at = e(() => {
    ((rt = a()),
      (it = (e) =>
        !e || typeof e == `function`
          ? e
          : (t) => {
              e.current = t;
            }));
  }))();
}
function ot(e) {
  return e && `setState` in e ? st.default.findDOMNode(e) : (e ?? null);
}
var st;
function ct() {
  return (ct = e(() => {
    st = t(i());
  }))();
}
var H, lt, ut;
function dt() {
  return (dt = e(() => {
    ((H = t(a())),
      Oe(),
      at(),
      ct(),
      (lt = r()),
      (ut = H.forwardRef(
        (
          {
            onEnter: e,
            onEntering: t,
            onEntered: n,
            onExit: r,
            onExiting: i,
            onExited: a,
            addEndListener: o,
            children: s,
            childRef: c,
            ...l
          },
          u,
        ) => {
          let d = (0, H.useRef)(null),
            f = nt(d, c),
            p = (e) => {
              f(ot(e));
            },
            m = (e) => (t) => {
              e && d.current && e(d.current, t);
            },
            h = (0, H.useCallback)(m(e), [e]),
            g = (0, H.useCallback)(m(t), [t]),
            _ = (0, H.useCallback)(m(n), [n]),
            v = (0, H.useCallback)(m(r), [r]),
            y = (0, H.useCallback)(m(i), [i]),
            b = (0, H.useCallback)(m(a), [a]),
            x = (0, H.useCallback)(m(o), [o]);
          return (0, lt.jsx)(De, {
            ref: u,
            ...l,
            onEnter: h,
            onEntered: _,
            onEntering: g,
            onExit: v,
            onExited: b,
            onExiting: y,
            addEndListener: x,
            nodeRef: d,
            children:
              typeof s == `function`
                ? (e, t) => s(e, { ...t, ref: p })
                : H.cloneElement(s, { ref: p }),
          });
        },
      )),
      (ut.displayName = `TransitionWrapper`));
  }))();
}
function ft(e, t) {
  let n = t[`offset${e[0].toUpperCase()}${e.slice(1)}`],
    r = gt[e];
  return n + parseInt(z(t, r[0]), 10) + parseInt(z(t, r[1]), 10);
}
var pt, mt, ht, gt, _t, vt;
function yt() {
  return (yt = e(() => {
    ((pt = t(o())),
      B(),
      (mt = t(a())),
      Oe(),
      Me(),
      Ze(),
      $e(),
      dt(),
      (ht = r()),
      (gt = {
        height: [`marginTop`, `marginBottom`],
        width: [`marginLeft`, `marginRight`],
      }),
      (_t = {
        [Ce]: `collapse`,
        [Ee]: `collapsing`,
        [we]: `collapsing`,
        [Te]: `collapse show`,
      }),
      (vt = mt.forwardRef(
        (
          {
            onEnter: e,
            onEntering: t,
            onEntered: n,
            onExit: r,
            onExiting: i,
            className: a,
            children: o,
            dimension: s = `height`,
            in: c = !1,
            timeout: l = 300,
            mountOnEnter: u = !1,
            unmountOnExit: d = !1,
            appear: f = !1,
            getDimensionValue: p = ft,
            ...m
          },
          h,
        ) => {
          let g = typeof s == `function` ? s() : s,
            _ = (0, mt.useMemo)(
              () =>
                Qe((e) => {
                  e.style[g] = `0`;
                }, e),
              [g, e],
            ),
            v = (0, mt.useMemo)(
              () =>
                Qe((e) => {
                  let t = `scroll${g[0].toUpperCase()}${g.slice(1)}`;
                  e.style[g] = `${e[t]}px`;
                }, t),
              [g, t],
            ),
            y = (0, mt.useMemo)(
              () =>
                Qe((e) => {
                  e.style[g] = null;
                }, n),
              [g, n],
            ),
            b = (0, mt.useMemo)(
              () =>
                Qe((e) => {
                  ((e.style[g] = `${p(g, e)}px`), et(e));
                }, r),
              [r, p, g],
            ),
            x = (0, mt.useMemo)(
              () =>
                Qe((e) => {
                  e.style[g] = null;
                }, i),
              [g, i],
            );
          return (0, ht.jsx)(ut, {
            ref: h,
            addEndListener: Xe,
            ...m,
            'aria-expanded': m.role ? c : null,
            onEnter: _,
            onEntering: v,
            onEntered: y,
            onExit: b,
            onExiting: x,
            childRef: je(o),
            in: c,
            timeout: l,
            mountOnEnter: u,
            unmountOnExit: d,
            appear: f,
            children: (e, t) =>
              mt.cloneElement(o, {
                ...t,
                className: (0, pt.default)(
                  a,
                  o.props.className,
                  _t[e],
                  g === `width` && `collapse-horizontal`,
                ),
              }),
          });
        },
      )),
      (vt.displayName = `Collapse`));
  }))();
}
function bt(e, t) {
  return Array.isArray(e) ? e.includes(t) : e === t;
}
var xt, St;
function Ct() {
  return (Ct = e(() => {
    ((xt = t(a())),
      (St = xt.createContext({})),
      (St.displayName = `AccordionContext`));
  }))();
}
var wt, Tt, Et, Dt, Ot;
function kt() {
  return (kt = e(() => {
    ((wt = t(o())),
      (Tt = t(a())),
      (Et = a()),
      N(),
      yt(),
      Ct(),
      (Dt = r()),
      (Ot = Tt.forwardRef(
        (
          {
            as: e = `div`,
            bsPrefix: t,
            className: n,
            children: r,
            eventKey: i,
            ...a
          },
          o,
        ) => {
          let { activeEventKey: s } = (0, Et.useContext)(St);
          return (
            (t = w(t, `accordion-collapse`)),
            (0, Dt.jsx)(vt, {
              ref: o,
              in: bt(s, i),
              ...a,
              className: (0, wt.default)(n, t),
              children: (0, Dt.jsx)(e, { children: Tt.Children.only(r) }),
            })
          );
        },
      )),
      (Ot.displayName = `AccordionCollapse`));
  }))();
}
var At, jt;
function Mt() {
  return (Mt = e(() => {
    ((At = t(a())),
      (jt = At.createContext({ eventKey: `` })),
      (jt.displayName = `AccordionItemContext`));
  }))();
}
var Nt, Pt, Ft, It, Lt;
function Rt() {
  return (Rt = e(() => {
    ((Nt = t(o())),
      (Pt = t(a())),
      (Ft = a()),
      N(),
      kt(),
      Mt(),
      (It = r()),
      (Lt = Pt.forwardRef(
        (
          {
            as: e = `div`,
            bsPrefix: t,
            className: n,
            onEnter: r,
            onEntering: i,
            onEntered: a,
            onExit: o,
            onExiting: s,
            onExited: c,
            ...l
          },
          u,
        ) => {
          t = w(t, `accordion-body`);
          let { eventKey: d } = (0, Ft.useContext)(jt);
          return (0, It.jsx)(Ot, {
            eventKey: d,
            onEnter: r,
            onEntering: i,
            onEntered: a,
            onExit: o,
            onExiting: s,
            onExited: c,
            children: (0, It.jsx)(e, {
              ref: u,
              ...l,
              className: (0, Nt.default)(n, t),
            }),
          });
        },
      )),
      (Lt.displayName = `AccordionBody`));
  }))();
}
function zt(e, t) {
  let {
    activeEventKey: n,
    onSelect: r,
    alwaysOpen: i,
  } = (0, Vt.useContext)(St);
  return (a) => {
    let o = e === n ? null : e;
    (i &&
      (o = Array.isArray(n)
        ? n.includes(e)
          ? n.filter((t) => t !== e)
          : [...n, e]
        : [e]),
      r?.(o, a),
      t?.(a));
  };
}
var Bt, Vt, Ht, Ut, Wt;
function Gt() {
  return (Gt = e(() => {
    ((Bt = t(a())),
      (Vt = a()),
      (Ht = t(o())),
      Ct(),
      Mt(),
      N(),
      (Ut = r()),
      (Wt = Bt.forwardRef(
        (
          { as: e = `button`, bsPrefix: t, className: n, onClick: r, ...i },
          a,
        ) => {
          t = w(t, `accordion-button`);
          let { eventKey: o } = (0, Vt.useContext)(jt),
            s = zt(o, r),
            { activeEventKey: c } = (0, Vt.useContext)(St);
          return (
            e === `button` && (i.type = `button`),
            (0, Ut.jsx)(e, {
              ref: a,
              onClick: s,
              ...i,
              'aria-expanded': Array.isArray(c) ? c.includes(o) : o === c,
              className: (0, Ht.default)(n, t, !bt(c, o) && `collapsed`),
            })
          );
        },
      )),
      (Wt.displayName = `AccordionButton`));
  }))();
}
var Kt, qt, Jt, Yt;
function Xt() {
  return (Xt = e(() => {
    ((Kt = t(o())),
      (qt = t(a())),
      N(),
      Gt(),
      (Jt = r()),
      (Yt = qt.forwardRef(
        (
          {
            as: e = `h2`,
            'aria-controls': t,
            bsPrefix: n,
            className: r,
            children: i,
            onClick: a,
            ...o
          },
          s,
        ) => (
          (n = w(n, `accordion-header`)),
          (0, Jt.jsx)(e, {
            ref: s,
            ...o,
            className: (0, Kt.default)(r, n),
            children: (0, Jt.jsx)(Wt, {
              onClick: a,
              'aria-controls': t,
              children: i,
            }),
          })
        ),
      )),
      (Yt.displayName = `AccordionHeader`));
  }))();
}
var Zt, Qt, $t, en, tn;
function nn() {
  return (nn = e(() => {
    ((Zt = t(o())),
      (Qt = t(a())),
      ($t = a()),
      N(),
      Mt(),
      (en = r()),
      (tn = Qt.forwardRef(
        (
          { as: e = `div`, bsPrefix: t, className: n, eventKey: r, ...i },
          a,
        ) => {
          t = w(t, `accordion-item`);
          let o = (0, $t.useMemo)(() => ({ eventKey: r }), [r]);
          return (0, en.jsx)(jt.Provider, {
            value: o,
            children: (0, en.jsx)(e, {
              ref: a,
              ...i,
              className: (0, Zt.default)(n, t),
            }),
          });
        },
      )),
      (tn.displayName = `AccordionItem`));
  }))();
}
var rn, an, on, sn, cn, ln;
function un() {
  return (un = e(() => {
    ((rn = t(o())),
      (an = t(a())),
      (on = a()),
      C(),
      N(),
      Rt(),
      Gt(),
      kt(),
      Ct(),
      Xt(),
      nn(),
      (sn = r()),
      (cn = an.forwardRef((e, t) => {
        let {
            as: n = `div`,
            activeKey: r,
            bsPrefix: i,
            className: a,
            onSelect: o,
            flush: s,
            alwaysOpen: c,
            ...l
          } = h(e, { activeKey: `onSelect` }),
          u = w(i, `accordion`),
          d = (0, on.useMemo)(
            () => ({ activeEventKey: r, onSelect: o, alwaysOpen: c }),
            [r, o, c],
          );
        return (0, sn.jsx)(St.Provider, {
          value: d,
          children: (0, sn.jsx)(n, {
            ref: t,
            ...l,
            className: (0, rn.default)(a, u, s && `${u}-flush`),
          }),
        });
      })),
      (cn.displayName = `Accordion`),
      (ln = Object.assign(cn, {
        Button: Wt,
        Collapse: Ot,
        Item: tn,
        Header: Yt,
        Body: Lt,
      })));
  }))();
}
function dn(e) {
  let t = (0, fn.useRef)(e);
  return (
    (0, fn.useEffect)(() => {
      t.current = e;
    }, [e]),
    t
  );
}
var fn;
function pn() {
  return (pn = e(() => {
    fn = a();
  }))();
}
function mn(e) {
  let t = dn(e);
  return (0, hn.useCallback)(
    function (...e) {
      return t.current && t.current(...e);
    },
    [t],
  );
}
var hn;
function gn() {
  return (gn = e(() => {
    ((hn = a()), pn());
  }))();
}
var _n, vn, yn, bn;
function xn() {
  return (xn = e(() => {
    ((_n = t(a())),
      (vn = t(o())),
      (yn = r()),
      (bn = (e) =>
        _n.forwardRef((t, n) =>
          (0, yn.jsx)(`div`, {
            ...t,
            ref: n,
            className: (0, vn.default)(t.className, e),
          }),
        )));
  }))();
}
var Sn, Cn, wn, Tn, En;
function Dn() {
  return (Dn = e(() => {
    ((Sn = t(a())),
      (Cn = t(o())),
      N(),
      xn(),
      (wn = r()),
      (Tn = bn(`h4`)),
      (Tn.displayName = `DivStyledAsH4`),
      (En = Sn.forwardRef(
        ({ className: e, bsPrefix: t, as: n = Tn, ...r }, i) => (
          (t = w(t, `alert-heading`)),
          (0, wn.jsx)(n, { ref: i, className: (0, Cn.default)(e, t), ...r })
        ),
      )),
      (En.displayName = `AlertHeading`));
  }))();
}
function On() {
  return (0, kn.useState)(null);
}
var kn;
function An() {
  return (An = e(() => {
    kn = a();
  }))();
}
function jn(e) {
  let t = (0, Mn.useRef)(e);
  return (
    (0, Mn.useEffect)(() => {
      t.current = e;
    }, [e]),
    t
  );
}
var Mn;
function Nn() {
  return (Nn = e(() => {
    Mn = a();
  }))();
}
function U(e) {
  let t = jn(e);
  return (0, Pn.useCallback)(
    function (...e) {
      return t.current && t.current(...e);
    },
    [t],
  );
}
var Pn;
function W() {
  return (W = e(() => {
    ((Pn = a()), Nn());
  }))();
}
function Fn(e, t, n, r = !1) {
  let i = U(n);
  (0, In.useEffect)(() => {
    let n = typeof e == `function` ? e() : e;
    return (n.addEventListener(t, i, r), () => n.removeEventListener(t, i, r));
  }, [e]);
}
var In;
function Ln() {
  return (Ln = e(() => {
    ((In = a()), W());
  }))();
}
function Rn() {
  return (Rn = e(() => {
    (Ln(), a());
  }))();
}
function zn() {
  return (zn = e(() => {
    (a(), Nn());
  }))();
}
function Bn() {
  return (Bn = e(() => {
    (a(), Nn());
  }))();
}
function Vn() {
  return (Vn = e(() => {
    a();
  }))();
}
function Hn() {
  return (Hn = e(() => {
    Vn();
  }))();
}
function Un() {
  let e = (0, Wn.useRef)(!0),
    t = (0, Wn.useRef)(() => e.current);
  return (
    (0, Wn.useEffect)(
      () => (
        (e.current = !0),
        () => {
          e.current = !1;
        }
      ),
      [],
    ),
    t.current
  );
}
var Wn;
function Gn() {
  return (Gn = e(() => {
    Wn = a();
  }))();
}
function Kn(e) {
  let t = (0, qn.useRef)(null);
  return (
    (0, qn.useEffect)(() => {
      t.current = e;
    }),
    t.current
  );
}
var qn;
function Jn() {
  return (Jn = e(() => {
    qn = a();
  }))();
}
function Yn() {
  return (Yn = e(() => {
    a();
  }))();
}
var Xn, Zn, Qn, $n;
function er() {
  return (er = e(() => {
    ((Xn = a()),
      (Zn =
        typeof global < `u` &&
        global.navigator &&
        global.navigator.product === `ReactNative`),
      (Qn = typeof document < `u`),
      ($n = Qn || Zn ? Xn.useLayoutEffect : Xn.useEffect));
  }))();
}
function tr() {
  return (tr = e(() => {
    (a(), er());
  }))();
}
function nr() {
  return (nr = e(() => {
    (An(),
      Nn(),
      W(),
      Ln(),
      Rn(),
      zn(),
      Bn(),
      Vn(),
      Hn(),
      Gn(),
      Jn(),
      Yn(),
      tr());
  }))();
}
function rr(e, t) {
  if (e == null) return {};
  var n = {};
  for (var r in e)
    if ({}.hasOwnProperty.call(e, r)) {
      if (t.indexOf(r) >= 0) continue;
      n[r] = e[r];
    }
  return n;
}
function ir(e) {
  return !e || e.trim() === `#`;
}
function ar({
  tagName: e,
  disabled: t,
  href: n,
  target: r,
  rel: i,
  role: a,
  onClick: o,
  tabIndex: s = 0,
  type: c,
}) {
  e ||= n != null || r != null || i != null ? `a` : `button`;
  let l = { tagName: e };
  if (e === `button`) return [{ type: c || `button`, disabled: t }, l];
  let u = (r) => {
    ((t || (e === `a` && ir(n))) && r.preventDefault(),
      t ? r.stopPropagation() : o?.(r));
  };
  return (
    e === `a` && ((n ||= `#`), t && (n = void 0)),
    [
      {
        role: a ?? `button`,
        disabled: void 0,
        tabIndex: t ? void 0 : s,
        href: n,
        target: e === `a` ? r : void 0,
        'aria-disabled': t || void 0,
        rel: e === `a` ? i : void 0,
        onClick: u,
        onKeyDown: (e) => {
          e.key === ` ` && (e.preventDefault(), u(e));
        },
      },
      l,
    ]
  );
}
var or, sr, cr, lr;
function ur() {
  return (ur = e(() => {
    ((or = t(a())),
      (sr = r()),
      (cr = [`as`, `disabled`]),
      (lr = or.forwardRef((e, t) => {
        let { as: n, disabled: r } = e,
          i = rr(e, cr),
          [a, { tagName: o }] = ar(
            Object.assign({ tagName: n, disabled: r }, i),
          );
        return (0, sr.jsx)(o, Object.assign({}, i, a, { ref: t }));
      })),
      (lr.displayName = `Button`));
  }))();
}
function dr(e, t) {
  if (e == null) return {};
  var n = {};
  for (var r in e)
    if ({}.hasOwnProperty.call(e, r)) {
      if (t.indexOf(r) >= 0) continue;
      n[r] = e[r];
    }
  return n;
}
function fr(e) {
  return !e || e.trim() === `#`;
}
var pr, mr, hr, gr;
function _r() {
  return (_r = e(() => {
    ((pr = t(a())),
      nr(),
      ur(),
      (mr = r()),
      (hr = [`onKeyDown`]),
      (gr = pr.forwardRef((e, t) => {
        let { onKeyDown: n } = e,
          r = dr(e, hr),
          [i] = ar(Object.assign({ tagName: `a` }, r)),
          a = U((e) => {
            (i.onKeyDown(e), n?.(e));
          });
        return fr(r.href) || r.role === `button`
          ? (0, mr.jsx)(`a`, Object.assign({ ref: t }, r, i, { onKeyDown: a }))
          : (0, mr.jsx)(`a`, Object.assign({ ref: t }, r, { onKeyDown: n }));
      })),
      (gr.displayName = `Anchor`));
  }))();
}
var vr, yr, br, xr;
function Sr() {
  return (Sr = e(() => {
    ((vr = t(a())),
      (yr = t(o())),
      _r(),
      N(),
      (br = r()),
      (xr = vr.forwardRef(
        ({ className: e, bsPrefix: t, as: n = gr, ...r }, i) => (
          (t = w(t, `alert-link`)),
          (0, br.jsx)(n, { ref: i, className: (0, yr.default)(e, t), ...r })
        ),
      )),
      (xr.displayName = `AlertLink`));
  }))();
}
var Cr, wr, Tr, Er, Dr, Or;
function kr() {
  return (kr = e(() => {
    ((Cr = t(o())),
      (wr = t(a())),
      (Tr = a()),
      Oe(),
      Me(),
      Ze(),
      dt(),
      (Er = r()),
      (Dr = { [we]: `show`, [Te]: `show` }),
      (Or = wr.forwardRef(
        (
          {
            className: e,
            children: t,
            transitionClasses: n = {},
            onEnter: r,
            ...i
          },
          a,
        ) => {
          let o = {
              in: !1,
              timeout: 300,
              mountOnEnter: !1,
              unmountOnExit: !1,
              appear: !1,
              ...i,
            },
            s = (0, Tr.useCallback)(
              (e, t) => {
                (et(e), r?.(e, t));
              },
              [r],
            );
          return (0, Er.jsx)(ut, {
            ref: a,
            addEndListener: Xe,
            ...o,
            onEnter: s,
            childRef: je(t),
            children: (r, i) =>
              wr.cloneElement(t, {
                ...i,
                className: (0, Cr.default)(
                  `fade`,
                  e,
                  t.props.className,
                  Dr[r],
                  n[r],
                ),
              }),
          });
        },
      )),
      (Or.displayName = `Fade`));
  }))();
}
var Ar, jr, Mr, Nr, Pr, Fr;
function Ir() {
  return (Ir = e(() => {
    ((Ar = t(fe())),
      (jr = t(a())),
      (Mr = t(o())),
      (Nr = r()),
      (Pr = {
        'aria-label': Ar.default.string,
        onClick: Ar.default.func,
        variant: Ar.default.oneOf([`white`]),
      }),
      (Fr = jr.forwardRef(
        ({ className: e, variant: t, 'aria-label': n = `Close`, ...r }, i) =>
          (0, Nr.jsx)(`button`, {
            ref: i,
            type: `button`,
            className: (0, Mr.default)(`btn-close`, t && `btn-close-${t}`, e),
            'aria-label': n,
            ...r,
          }),
      )),
      (Fr.displayName = `CloseButton`),
      (Fr.propTypes = Pr));
  }))();
}
var Lr, Rr, zr, Br, Vr;
function Hr() {
  return (Hr = e(() => {
    ((Lr = t(o())),
      (Rr = t(a())),
      C(),
      gn(),
      N(),
      Dn(),
      Sr(),
      kr(),
      Ir(),
      (zr = r()),
      (Br = Rr.forwardRef((e, t) => {
        let {
            bsPrefix: n,
            show: r = !0,
            closeLabel: i = `Close alert`,
            closeVariant: a,
            className: o,
            children: s,
            variant: c = `primary`,
            onClose: l,
            dismissible: u,
            transition: d = Or,
            ...f
          } = h(e, { show: `onClose` }),
          p = w(n, `alert`),
          m = mn((e) => {
            l && l(!1, e);
          }),
          g = d === !0 ? Or : d,
          _ = (0, zr.jsxs)(`div`, {
            role: `alert`,
            ...(g ? void 0 : f),
            ref: t,
            className: (0, Lr.default)(
              o,
              p,
              c && `${p}-${c}`,
              u && `${p}-dismissible`,
            ),
            children: [
              u && (0, zr.jsx)(Fr, { onClick: m, 'aria-label': i, variant: a }),
              s,
            ],
          });
        return g
          ? (0, zr.jsx)(g, {
              unmountOnExit: !0,
              ...f,
              ref: void 0,
              in: r,
              children: _,
            })
          : r
            ? _
            : null;
      })),
      (Br.displayName = `Alert`),
      (Vr = Object.assign(Br, { Link: xr, Heading: En })));
  }))();
}
var Ur, Wr, Gr, Kr;
function qr() {
  return (qr = e(() => {
    ((Ur = t(o())),
      (Wr = t(a())),
      N(),
      (Gr = r()),
      (Kr = Wr.forwardRef(
        (
          {
            bsPrefix: e,
            bg: t = `primary`,
            pill: n = !1,
            text: r,
            className: i,
            as: a = `span`,
            ...o
          },
          s,
        ) => {
          let c = w(e, `badge`);
          return (0, Gr.jsx)(a, {
            ref: s,
            ...o,
            className: (0, Ur.default)(
              i,
              c,
              n && `rounded-pill`,
              r && `text-${r}`,
              t && `bg-${t}`,
            ),
          });
        },
      )),
      (Kr.displayName = `Badge`));
  }))();
}
var Jr, Yr, Xr, Zr;
function Qr() {
  return (Qr = e(() => {
    ((Jr = t(o())),
      (Yr = t(a())),
      ur(),
      N(),
      (Xr = r()),
      (Zr = Yr.forwardRef(
        (
          {
            as: e,
            bsPrefix: t,
            variant: n = `primary`,
            size: r,
            active: i = !1,
            disabled: a = !1,
            className: o,
            ...s
          },
          c,
        ) => {
          let l = w(t, `btn`),
            [u, { tagName: d }] = ar({ tagName: e, disabled: a, ...s });
          return (0, Xr.jsx)(d, {
            ...u,
            ...s,
            ref: c,
            disabled: a,
            className: (0, Jr.default)(
              o,
              l,
              i && `active`,
              n && `${l}-${n}`,
              r && `${l}-${r}`,
              s.href && a && `disabled`,
            ),
          });
        },
      )),
      (Zr.displayName = `Button`));
  }))();
}
var $r, ei, ti, ni;
function ri() {
  return (ri = e(() => {
    (($r = t(a())),
      (ei = t(o())),
      N(),
      (ti = r()),
      (ni = $r.forwardRef(
        ({ className: e, bsPrefix: t, as: n = `div`, ...r }, i) => (
          (t = w(t, `card-body`)),
          (0, ti.jsx)(n, { ref: i, className: (0, ei.default)(e, t), ...r })
        ),
      )),
      (ni.displayName = `CardBody`));
  }))();
}
var ii, ai, oi, si;
function ci() {
  return (ci = e(() => {
    ((ii = t(a())),
      (ai = t(o())),
      N(),
      (oi = r()),
      (si = ii.forwardRef(
        ({ className: e, bsPrefix: t, as: n = `div`, ...r }, i) => (
          (t = w(t, `card-footer`)),
          (0, oi.jsx)(n, { ref: i, className: (0, ai.default)(e, t), ...r })
        ),
      )),
      (si.displayName = `CardFooter`));
  }))();
}
var li, ui;
function di() {
  return (di = e(() => {
    ((li = t(a())),
      (ui = li.createContext(null)),
      (ui.displayName = `CardHeaderContext`));
  }))();
}
var fi, pi, mi, hi, gi;
function _i() {
  return (_i = e(() => {
    ((fi = t(o())),
      (pi = t(a())),
      (mi = a()),
      N(),
      di(),
      (hi = r()),
      (gi = pi.forwardRef(
        ({ bsPrefix: e, className: t, as: n = `div`, ...r }, i) => {
          let a = w(e, `card-header`),
            o = (0, mi.useMemo)(() => ({ cardHeaderBsPrefix: a }), [a]);
          return (0, hi.jsx)(ui.Provider, {
            value: o,
            children: (0, hi.jsx)(n, {
              ref: i,
              ...r,
              className: (0, fi.default)(t, a),
            }),
          });
        },
      )),
      (gi.displayName = `CardHeader`));
  }))();
}
var vi, yi, bi, xi;
function Si() {
  return (Si = e(() => {
    ((vi = t(o())),
      (yi = t(a())),
      N(),
      (bi = r()),
      (xi = yi.forwardRef(
        ({ bsPrefix: e, className: t, variant: n, as: r = `img`, ...i }, a) => {
          let o = w(e, `card-img`);
          return (0, bi.jsx)(r, {
            ref: a,
            className: (0, vi.default)(n ? `${o}-${n}` : o, t),
            ...i,
          });
        },
      )),
      (xi.displayName = `CardImg`));
  }))();
}
var Ci, wi, Ti, Ei;
function Di() {
  return (Di = e(() => {
    ((Ci = t(a())),
      (wi = t(o())),
      N(),
      (Ti = r()),
      (Ei = Ci.forwardRef(
        ({ className: e, bsPrefix: t, as: n = `div`, ...r }, i) => (
          (t = w(t, `card-img-overlay`)),
          (0, Ti.jsx)(n, { ref: i, className: (0, wi.default)(e, t), ...r })
        ),
      )),
      (Ei.displayName = `CardImgOverlay`));
  }))();
}
var Oi, ki, Ai, ji;
function Mi() {
  return (Mi = e(() => {
    ((Oi = t(a())),
      (ki = t(o())),
      N(),
      (Ai = r()),
      (ji = Oi.forwardRef(
        ({ className: e, bsPrefix: t, as: n = `a`, ...r }, i) => (
          (t = w(t, `card-link`)),
          (0, Ai.jsx)(n, { ref: i, className: (0, ki.default)(e, t), ...r })
        ),
      )),
      (ji.displayName = `CardLink`));
  }))();
}
var Ni, Pi, Fi, Ii, Li;
function Ri() {
  return (Ri = e(() => {
    ((Ni = t(a())),
      (Pi = t(o())),
      N(),
      xn(),
      (Fi = r()),
      (Ii = bn(`h6`)),
      (Li = Ni.forwardRef(
        ({ className: e, bsPrefix: t, as: n = Ii, ...r }, i) => (
          (t = w(t, `card-subtitle`)),
          (0, Fi.jsx)(n, { ref: i, className: (0, Pi.default)(e, t), ...r })
        ),
      )),
      (Li.displayName = `CardSubtitle`));
  }))();
}
var zi, Bi, Vi, Hi;
function Ui() {
  return (Ui = e(() => {
    ((zi = t(a())),
      (Bi = t(o())),
      N(),
      (Vi = r()),
      (Hi = zi.forwardRef(
        ({ className: e, bsPrefix: t, as: n = `p`, ...r }, i) => (
          (t = w(t, `card-text`)),
          (0, Vi.jsx)(n, { ref: i, className: (0, Bi.default)(e, t), ...r })
        ),
      )),
      (Hi.displayName = `CardText`));
  }))();
}
var Wi, Gi, Ki, qi, Ji;
function Yi() {
  return (Yi = e(() => {
    ((Wi = t(a())),
      (Gi = t(o())),
      N(),
      xn(),
      (Ki = r()),
      (qi = bn(`h5`)),
      (Ji = Wi.forwardRef(
        ({ className: e, bsPrefix: t, as: n = qi, ...r }, i) => (
          (t = w(t, `card-title`)),
          (0, Ki.jsx)(n, { ref: i, className: (0, Gi.default)(e, t), ...r })
        ),
      )),
      (Ji.displayName = `CardTitle`));
  }))();
}
var Xi, Zi, Qi, $i, ea;
function ta() {
  return (ta = e(() => {
    ((Xi = t(o())),
      (Zi = t(a())),
      N(),
      ri(),
      ci(),
      _i(),
      Si(),
      Di(),
      Mi(),
      Ri(),
      Ui(),
      Yi(),
      (Qi = r()),
      ($i = Zi.forwardRef(
        (
          {
            bsPrefix: e,
            className: t,
            bg: n,
            text: r,
            border: i,
            body: a = !1,
            children: o,
            as: s = `div`,
            ...c
          },
          l,
        ) => {
          let u = w(e, `card`);
          return (0, Qi.jsx)(s, {
            ref: l,
            ...c,
            className: (0, Xi.default)(
              t,
              u,
              n && `bg-${n}`,
              r && `text-${r}`,
              i && `border-${i}`,
            ),
            children: a ? (0, Qi.jsx)(ni, { children: o }) : o,
          });
        },
      )),
      ($i.displayName = `Card`),
      (ea = Object.assign($i, {
        Img: xi,
        Title: Ji,
        Subtitle: Li,
        Body: ni,
        Link: ji,
        Text: Hi,
        Header: gi,
        Footer: si,
        ImgOverlay: Ei,
      })));
  }))();
}
function na(e) {
  let t = (0, ra.useRef)(e);
  return ((t.current = e), t);
}
var ra;
function ia() {
  return (ia = e(() => {
    ra = a();
  }))();
}
function aa(e) {
  let t = na(e);
  (0, oa.useEffect)(() => () => t.current(), []);
}
var oa;
function sa() {
  return (sa = e(() => {
    (ia(), (oa = a()));
  }))();
}
function ca(e, t) {
  return la.Children.toArray(e).some(
    (e) => la.isValidElement(e) && e.type === t,
  );
}
var la;
function ua() {
  return (ua = e(() => {
    la = t(a());
  }))();
}
function da({ as: e, bsPrefix: t, className: n, ...r }) {
  t = w(t, `col`);
  let i = T(),
    a = E(),
    o = [],
    s = [];
  return (
    i.forEach((e) => {
      let n = r[e];
      delete r[e];
      let i, c, l;
      typeof n == `object` && n
        ? ({ span: i, offset: c, order: l } = n)
        : (i = n);
      let u = e === a ? `` : `-${e}`;
      (i && o.push(i === !0 ? `${t}${u}` : `${t}${u}-${i}`),
        l != null && s.push(`order${u}-${l}`),
        c != null && s.push(`offset${u}-${c}`));
    }),
    [
      { ...r, className: (0, fa.default)(n, ...o, ...s) },
      { as: e, bsPrefix: t, spans: o },
    ]
  );
}
var fa, pa, ma, ha;
function ga() {
  return (ga = e(() => {
    ((fa = t(o())),
      (pa = t(a())),
      N(),
      (ma = r()),
      (ha = pa.forwardRef((e, t) => {
        let [{ className: n, ...r }, { as: i = `div`, bsPrefix: a, spans: o }] =
          da(e);
        return (0, ma.jsx)(i, {
          ...r,
          ref: t,
          className: (0, fa.default)(n, !o.length && a),
        });
      })),
      (ha.displayName = `Col`));
  }))();
}
var _a, va, ya, ba;
function xa() {
  return (xa = e(() => {
    ((_a = t(o())),
      (va = t(a())),
      N(),
      (ya = r()),
      (ba = va.forwardRef(
        (
          { bsPrefix: e, fluid: t = !1, as: n = `div`, className: r, ...i },
          a,
        ) => {
          let o = w(e, `container`),
            s = typeof t == `string` ? `-${t}` : `-fluid`;
          return (0, ya.jsx)(n, {
            ref: a,
            ...i,
            className: (0, _a.default)(r, t ? `${o}${s}` : o),
          });
        },
      )),
      (ba.displayName = `Container`));
  }))();
}
function Sa(e, t) {
  return Ca(e.querySelectorAll(t));
}
var Ca;
function wa() {
  return (wa = e(() => {
    Ca = Function.prototype.bind.call(Function.prototype.call, [].slice);
  }))();
}
function Ta(e, t, n) {
  let r = (0, Ea.useRef)(e !== void 0),
    [i, a] = (0, Ea.useState)(t),
    o = e !== void 0,
    s = r.current;
  return (
    (r.current = o),
    !o && s && i !== t && a(t),
    [
      o ? e : i,
      (0, Ea.useCallback)(
        (...e) => {
          let [t, ...r] = e,
            i = n?.(t, ...r);
          return (a(t), i);
        },
        [n],
      ),
    ]
  );
}
var Ea;
function Da() {
  return (Da = e(() => {
    Ea = a();
  }))();
}
function Oa() {
  let [, e] = (0, ka.useReducer)((e) => e + 1, 0);
  return e;
}
var ka;
function Aa() {
  return (Aa = e(() => {
    ka = a();
  }))();
}
var ja, Ma;
function Na() {
  return (Na = e(() => {
    ((ja = t(a())), (Ma = ja.createContext(null)));
  }))();
}
function Pa(e, t, n) {
  for (n of e.keys()) if (Fa(n, t)) return n;
}
function Fa(e, t) {
  var n, r, i;
  if (e === t) return !0;
  if (e && t && (n = e.constructor) === t.constructor) {
    if (n === Date) return e.getTime() === t.getTime();
    if (n === RegExp) return e.toString() === t.toString();
    if (n === Array) {
      if ((r = e.length) === t.length) for (; r-- && Fa(e[r], t[r]););
      return r === -1;
    }
    if (n === Set) {
      if (e.size !== t.size) return !1;
      for (r of e)
        if (
          ((i = r),
          (i && typeof i == `object` && ((i = Pa(t, i)), !i)) || !t.has(i))
        )
          return !1;
      return !0;
    }
    if (n === Map) {
      if (e.size !== t.size) return !1;
      for (r of e)
        if (
          ((i = r[0]),
          (i && typeof i == `object` && ((i = Pa(t, i)), !i)) ||
            !Fa(r[1], t.get(i)))
        )
          return !1;
      return !0;
    }
    if (n === ArrayBuffer) ((e = new Uint8Array(e)), (t = new Uint8Array(t)));
    else if (n === DataView) {
      if ((r = e.byteLength) === t.byteLength)
        for (; r-- && e.getInt8(r) === t.getInt8(r););
      return r === -1;
    }
    if (ArrayBuffer.isView(e)) {
      if ((r = e.byteLength) === t.byteLength) for (; r-- && e[r] === t[r];);
      return r === -1;
    }
    if (!n || typeof e == `object`) {
      for (n in ((r = 0), e))
        if (
          (Ia.call(e, n) && ++r && !Ia.call(t, n)) ||
          !(n in t) ||
          !Fa(e[n], t[n])
        )
          return !1;
      return Object.keys(t).length === r;
    }
  }
  return e !== e && t !== t;
}
var Ia;
function La() {
  return (La = e(() => {
    Ia = Object.prototype.hasOwnProperty;
  }))();
}
function Ra(e) {
  let t = Un();
  return [
    e[0],
    (0, za.useCallback)(
      (n) => {
        if (t()) return e[1](n);
      },
      [t, e[1]],
    ),
  ];
}
var za;
function Ba() {
  return (Ba = e(() => {
    ((za = a()), Gn());
  }))();
}
var G,
  Va,
  K,
  Ha,
  Ua,
  Wa,
  Ga,
  Ka,
  qa,
  Ja,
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
  oo;
function q() {
  return (q = e(() => {
    ((G = `bottom`),
      (Va = `right`),
      (K = `left`),
      (Ha = `auto`),
      (Ua = [`top`, G, Va, K]),
      (Wa = `start`),
      (Ga = `clippingParents`),
      (Ka = `viewport`),
      (qa = `popper`),
      (Ja = `reference`),
      (Ya = Ua.reduce(function (e, t) {
        return e.concat([t + `-` + Wa, t + `-end`]);
      }, [])),
      (Xa = [].concat(Ua, [Ha]).reduce(function (e, t) {
        return e.concat([t, t + `-` + Wa, t + `-end`]);
      }, [])),
      (Za = `beforeRead`),
      (Qa = `read`),
      ($a = `afterRead`),
      (eo = `beforeMain`),
      (to = `main`),
      (no = `afterMain`),
      (ro = `beforeWrite`),
      (io = `write`),
      (ao = `afterWrite`),
      (oo = [Za, Qa, $a, eo, to, no, ro, io, ao]));
  }))();
}
function so(e) {
  return e.split(`-`)[0];
}
function J(e) {
  if (e == null) return window;
  if (e.toString() !== `[object Window]`) {
    var t = e.ownerDocument;
    return (t && t.defaultView) || window;
  }
  return e;
}
function co(e) {
  return e instanceof J(e).Element || e instanceof Element;
}
function lo(e) {
  return e instanceof J(e).HTMLElement || e instanceof HTMLElement;
}
function uo(e) {
  return typeof ShadowRoot > `u`
    ? !1
    : e instanceof J(e).ShadowRoot || e instanceof ShadowRoot;
}
function Y() {
  return (Y = e(() => {}))();
}
var fo, po, mo;
function ho() {
  return (ho = e(() => {
    ((fo = Math.max), (po = Math.min), (mo = Math.round));
  }))();
}
function go() {
  var e = navigator.userAgentData;
  return e != null && e.brands && Array.isArray(e.brands)
    ? e.brands
        .map(function (e) {
          return e.brand + `/` + e.version;
        })
        .join(` `)
    : navigator.userAgent;
}
function _o() {
  return !/^((?!chrome|android).)*safari/i.test(go());
}
function vo() {
  return (vo = e(() => {}))();
}
function yo(e, t, n) {
  (t === void 0 && (t = !1), n === void 0 && (n = !1));
  var r = e.getBoundingClientRect(),
    i = 1,
    a = 1;
  t &&
    lo(e) &&
    ((i = (e.offsetWidth > 0 && mo(r.width) / e.offsetWidth) || 1),
    (a = (e.offsetHeight > 0 && mo(r.height) / e.offsetHeight) || 1));
  var o = (co(e) ? J(e) : window).visualViewport,
    s = !_o() && n,
    c = (r.left + (s && o ? o.offsetLeft : 0)) / i,
    l = (r.top + (s && o ? o.offsetTop : 0)) / a,
    u = r.width / i,
    d = r.height / a;
  return {
    width: u,
    height: d,
    top: l,
    right: c + u,
    bottom: l + d,
    left: c,
    x: c,
    y: l,
  };
}
function bo() {
  return (bo = e(() => {
    (Y(), ho(), vo());
  }))();
}
function xo(e) {
  var t = yo(e),
    n = e.offsetWidth,
    r = e.offsetHeight;
  return (
    Math.abs(t.width - n) <= 1 && (n = t.width),
    Math.abs(t.height - r) <= 1 && (r = t.height),
    { x: e.offsetLeft, y: e.offsetTop, width: n, height: r }
  );
}
function So() {
  return (So = e(() => {
    bo();
  }))();
}
function Co(e, t) {
  var n = t.getRootNode && t.getRootNode();
  if (e.contains(t)) return !0;
  if (n && uo(n)) {
    var r = t;
    do {
      if (r && e.isSameNode(r)) return !0;
      r = r.parentNode || r.host;
    } while (r);
  }
  return !1;
}
function wo() {
  return (wo = e(() => {
    Y();
  }))();
}
function To(e) {
  return e ? (e.nodeName || ``).toLowerCase() : null;
}
function Eo(e) {
  return J(e).getComputedStyle(e);
}
function Do() {
  return (Do = e(() => {}))();
}
function Oo(e) {
  return [`table`, `td`, `th`].indexOf(To(e)) >= 0;
}
function ko() {
  return (ko = e(() => {}))();
}
function Ao(e) {
  return ((co(e) ? e.ownerDocument : e.document) || window.document)
    .documentElement;
}
function jo() {
  return (jo = e(() => {
    Y();
  }))();
}
function Mo(e) {
  return To(e) === `html`
    ? e
    : e.assignedSlot || e.parentNode || (uo(e) ? e.host : null) || Ao(e);
}
function No() {
  return (No = e(() => {
    (jo(), Y());
  }))();
}
function Po(e) {
  return !lo(e) || Eo(e).position === `fixed` ? null : e.offsetParent;
}
function Fo(e) {
  var t = /firefox/i.test(go());
  if (/Trident/i.test(go()) && lo(e) && Eo(e).position === `fixed`) return null;
  var n = Mo(e);
  for (uo(n) && (n = n.host); lo(n) && [`html`, `body`].indexOf(To(n)) < 0;) {
    var r = Eo(n);
    if (
      r.transform !== `none` ||
      r.perspective !== `none` ||
      r.contain === `paint` ||
      [`transform`, `perspective`].indexOf(r.willChange) !== -1 ||
      (t && r.willChange === `filter`) ||
      (t && r.filter && r.filter !== `none`)
    )
      return n;
    n = n.parentNode;
  }
  return null;
}
function Io(e) {
  for (var t = J(e), n = Po(e); n && Oo(n) && Eo(n).position === `static`;)
    n = Po(n);
  return n &&
    (To(n) === `html` || (To(n) === `body` && Eo(n).position === `static`))
    ? t
    : n || Fo(e) || t;
}
function Lo() {
  return (Lo = e(() => {
    (Do(), Y(), ko(), No());
  }))();
}
function Ro(e) {
  return [`top`, `bottom`].indexOf(e) >= 0 ? `x` : `y`;
}
function zo(e, t, n) {
  return fo(e, po(t, n));
}
function Bo(e, t, n) {
  var r = zo(e, t, n);
  return r > n ? n : r;
}
function Vo() {
  return (Vo = e(() => {
    ho();
  }))();
}
function Ho() {
  return { top: 0, right: 0, bottom: 0, left: 0 };
}
function Uo(e) {
  return Object.assign({}, Ho(), e);
}
function Wo() {
  return (Wo = e(() => {}))();
}
function Go(e, t) {
  return t.reduce(function (t, n) {
    return ((t[n] = e), t);
  }, {});
}
function Ko(e) {
  var t,
    n = e.state,
    r = e.name,
    i = e.options,
    a = n.elements.arrow,
    o = n.modifiersData.popperOffsets,
    s = so(n.placement),
    c = Ro(s),
    l = [`left`, `right`].indexOf(s) >= 0 ? `height` : `width`;
  if (a && o) {
    var u = Jo(i.padding, n),
      d = xo(a),
      f = c === `y` ? `top` : K,
      p = c === `y` ? G : Va,
      m =
        n.rects.reference[l] + n.rects.reference[c] - o[c] - n.rects.popper[l],
      h = o[c] - n.rects.reference[c],
      g = Io(a),
      _ = g ? (c === `y` ? g.clientHeight || 0 : g.clientWidth || 0) : 0,
      v = m / 2 - h / 2,
      y = u[f],
      b = _ - d[l] - u[p],
      x = _ / 2 - d[l] / 2 + v,
      S = zo(y, x, b),
      C = c;
    n.modifiersData[r] = ((t = {}), (t[C] = S), (t.centerOffset = S - x), t);
  }
}
function qo(e) {
  var t = e.state,
    n = e.options.element,
    r = n === void 0 ? `[data-popper-arrow]` : n;
  r != null &&
    ((typeof r == `string` && ((r = t.elements.popper.querySelector(r)), !r)) ||
      (Co(t.elements.popper, r) && (t.elements.arrow = r)));
}
var Jo, Yo;
function Xo() {
  return (Xo = e(() => {
    (So(),
      wo(),
      Lo(),
      Vo(),
      Wo(),
      q(),
      (Jo = function (e, t) {
        return (
          (e =
            typeof e == `function`
              ? e(Object.assign({}, t.rects, { placement: t.placement }))
              : e),
          Uo(typeof e == `number` ? Go(e, Ua) : e)
        );
      }),
      (Yo = {
        name: `arrow`,
        enabled: !0,
        phase: `main`,
        fn: Ko,
        effect: qo,
        requires: [`popperOffsets`],
        requiresIfExists: [`preventOverflow`],
      }));
  }))();
}
function Zo(e) {
  return e.split(`-`)[1];
}
function Qo(e, t) {
  var n = e.x,
    r = e.y,
    i = t.devicePixelRatio || 1;
  return { x: mo(n * i) / i || 0, y: mo(r * i) / i || 0 };
}
function $o(e) {
  var t,
    n = e.popper,
    r = e.popperRect,
    i = e.placement,
    a = e.variation,
    o = e.offsets,
    s = e.position,
    c = e.gpuAcceleration,
    l = e.adaptive,
    u = e.roundOffsets,
    d = e.isFixed,
    f = o.x,
    p = f === void 0 ? 0 : f,
    m = o.y,
    h = m === void 0 ? 0 : m,
    g = typeof u == `function` ? u({ x: p, y: h }) : { x: p, y: h };
  ((p = g.x), (h = g.y));
  var _ = o.hasOwnProperty(`x`),
    v = o.hasOwnProperty(`y`),
    y = K,
    b = `top`,
    x = window;
  if (l) {
    var S = Io(n),
      C = `clientHeight`,
      w = `clientWidth`;
    if (
      (S === J(n) &&
        ((S = Ao(n)),
        Eo(S).position !== `static` &&
          s === `absolute` &&
          ((C = `scrollHeight`), (w = `scrollWidth`))),
      (S = S),
      i === `top` || ((i === `left` || i === `right`) && a === `end`))
    ) {
      b = G;
      var T = d && S === x && x.visualViewport ? x.visualViewport.height : S[C];
      ((h -= T - r.height), (h *= c ? 1 : -1));
    }
    if (i === `left` || ((i === `top` || i === `bottom`) && a === `end`)) {
      y = Va;
      var E = d && S === x && x.visualViewport ? x.visualViewport.width : S[w];
      ((p -= E - r.width), (p *= c ? 1 : -1));
    }
  }
  var D = Object.assign({ position: s }, l && ts),
    O = u === !0 ? Qo({ x: p, y: h }, J(n)) : { x: p, y: h };
  if (((p = O.x), (h = O.y), c)) {
    var k;
    return Object.assign(
      {},
      D,
      ((k = {}),
      (k[b] = v ? `0` : ``),
      (k[y] = _ ? `0` : ``),
      (k.transform =
        (x.devicePixelRatio || 1) <= 1
          ? `translate(` + p + `px, ` + h + `px)`
          : `translate3d(` + p + `px, ` + h + `px, 0)`),
      k),
    );
  }
  return Object.assign(
    {},
    D,
    ((t = {}),
    (t[b] = v ? h + `px` : ``),
    (t[y] = _ ? p + `px` : ``),
    (t.transform = ``),
    t),
  );
}
function es(e) {
  var t = e.state,
    n = e.options,
    r = n.gpuAcceleration,
    i = r === void 0 || r,
    a = n.adaptive,
    o = a === void 0 || a,
    s = n.roundOffsets,
    c = s === void 0 || s,
    l = {
      placement: so(t.placement),
      variation: Zo(t.placement),
      popper: t.elements.popper,
      popperRect: t.rects.popper,
      gpuAcceleration: i,
      isFixed: t.options.strategy === `fixed`,
    };
  (t.modifiersData.popperOffsets != null &&
    (t.styles.popper = Object.assign(
      {},
      t.styles.popper,
      $o(
        Object.assign({}, l, {
          offsets: t.modifiersData.popperOffsets,
          position: t.options.strategy,
          adaptive: o,
          roundOffsets: c,
        }),
      ),
    )),
    t.modifiersData.arrow != null &&
      (t.styles.arrow = Object.assign(
        {},
        t.styles.arrow,
        $o(
          Object.assign({}, l, {
            offsets: t.modifiersData.arrow,
            position: `absolute`,
            adaptive: !1,
            roundOffsets: c,
          }),
        ),
      )),
    (t.attributes.popper = Object.assign({}, t.attributes.popper, {
      'data-popper-placement': t.placement,
    })));
}
var ts, ns;
function rs() {
  return (rs = e(() => {
    (q(),
      Lo(),
      jo(),
      Do(),
      ho(),
      (ts = { top: `auto`, right: `auto`, bottom: `auto`, left: `auto` }),
      (ns = {
        name: `computeStyles`,
        enabled: !0,
        phase: `beforeWrite`,
        fn: es,
        data: {},
      }));
  }))();
}
function is(e) {
  var t = e.state,
    n = e.instance,
    r = e.options,
    i = r.scroll,
    a = i === void 0 || i,
    o = r.resize,
    s = o === void 0 || o,
    c = J(t.elements.popper),
    l = [].concat(t.scrollParents.reference, t.scrollParents.popper);
  return (
    a &&
      l.forEach(function (e) {
        e.addEventListener(`scroll`, n.update, as);
      }),
    s && c.addEventListener(`resize`, n.update, as),
    function () {
      (a &&
        l.forEach(function (e) {
          e.removeEventListener(`scroll`, n.update, as);
        }),
        s && c.removeEventListener(`resize`, n.update, as));
    }
  );
}
var as, os;
function ss() {
  return (ss = e(() => {
    ((as = { passive: !0 }),
      (os = {
        name: `eventListeners`,
        enabled: !0,
        phase: `write`,
        fn: function () {},
        effect: is,
        data: {},
      }));
  }))();
}
function cs(e) {
  return e.replace(/left|right|bottom|top/g, function (e) {
    return ls[e];
  });
}
var ls;
function us() {
  return (us = e(() => {
    ls = { left: `right`, right: `left`, bottom: `top`, top: `bottom` };
  }))();
}
function ds(e) {
  return e.replace(/start|end/g, function (e) {
    return fs[e];
  });
}
var fs;
function ps() {
  return (ps = e(() => {
    fs = { start: `end`, end: `start` };
  }))();
}
function ms(e) {
  var t = J(e);
  return { scrollLeft: t.pageXOffset, scrollTop: t.pageYOffset };
}
function hs() {
  return (hs = e(() => {}))();
}
function gs(e) {
  return yo(Ao(e)).left + ms(e).scrollLeft;
}
function _s() {
  return (_s = e(() => {
    (bo(), jo(), hs());
  }))();
}
function vs(e, t) {
  var n = J(e),
    r = Ao(e),
    i = n.visualViewport,
    a = r.clientWidth,
    o = r.clientHeight,
    s = 0,
    c = 0;
  if (i) {
    ((a = i.width), (o = i.height));
    var l = _o();
    (l || (!l && t === `fixed`)) && ((s = i.offsetLeft), (c = i.offsetTop));
  }
  return { width: a, height: o, x: s + gs(e), y: c };
}
function ys() {
  return (ys = e(() => {
    (jo(), _s(), vo());
  }))();
}
function bs(e) {
  var t = Ao(e),
    n = ms(e),
    r = e.ownerDocument?.body,
    i = fo(
      t.scrollWidth,
      t.clientWidth,
      r ? r.scrollWidth : 0,
      r ? r.clientWidth : 0,
    ),
    a = fo(
      t.scrollHeight,
      t.clientHeight,
      r ? r.scrollHeight : 0,
      r ? r.clientHeight : 0,
    ),
    o = -n.scrollLeft + gs(e),
    s = -n.scrollTop;
  return (
    Eo(r || t).direction === `rtl` &&
      (o += fo(t.clientWidth, r ? r.clientWidth : 0) - i),
    { width: i, height: a, x: o, y: s }
  );
}
function xs() {
  return (xs = e(() => {
    (jo(), Do(), _s(), hs(), ho());
  }))();
}
function Ss(e) {
  var t = Eo(e),
    n = t.overflow,
    r = t.overflowX,
    i = t.overflowY;
  return /auto|scroll|overlay|hidden/.test(n + i + r);
}
function Cs() {
  return (Cs = e(() => {
    Do();
  }))();
}
function ws(e) {
  return [`html`, `body`, `#document`].indexOf(To(e)) >= 0
    ? e.ownerDocument.body
    : lo(e) && Ss(e)
      ? e
      : ws(Mo(e));
}
function Ts() {
  return (Ts = e(() => {
    (No(), Cs(), Y());
  }))();
}
function Es(e, t) {
  t === void 0 && (t = []);
  var n = ws(e),
    r = n === e.ownerDocument?.body,
    i = J(n),
    a = r ? [i].concat(i.visualViewport || [], Ss(n) ? n : []) : n,
    o = t.concat(a);
  return r ? o : o.concat(Es(Mo(a)));
}
function Ds() {
  return (Ds = e(() => {
    (Ts(), No(), Cs());
  }))();
}
function Os(e) {
  return Object.assign({}, e, {
    left: e.x,
    top: e.y,
    right: e.x + e.width,
    bottom: e.y + e.height,
  });
}
function ks(e, t) {
  var n = yo(e, !1, t === `fixed`);
  return (
    (n.top += e.clientTop),
    (n.left += e.clientLeft),
    (n.bottom = n.top + e.clientHeight),
    (n.right = n.left + e.clientWidth),
    (n.width = e.clientWidth),
    (n.height = e.clientHeight),
    (n.x = n.left),
    (n.y = n.top),
    n
  );
}
function As(e, t, n) {
  return t === `viewport` ? Os(vs(e, n)) : co(t) ? ks(t, n) : Os(bs(Ao(e)));
}
function js(e) {
  var t = Es(Mo(e)),
    n = [`absolute`, `fixed`].indexOf(Eo(e).position) >= 0 && lo(e) ? Io(e) : e;
  return co(n)
    ? t.filter(function (e) {
        return co(e) && Co(e, n) && To(e) !== `body`;
      })
    : [];
}
function Ms(e, t, n, r) {
  var i = t === `clippingParents` ? js(e) : [].concat(t),
    a = [].concat(i, [n]),
    o = a[0],
    s = a.reduce(
      function (t, n) {
        var i = As(e, n, r);
        return (
          (t.top = fo(i.top, t.top)),
          (t.right = po(i.right, t.right)),
          (t.bottom = po(i.bottom, t.bottom)),
          (t.left = fo(i.left, t.left)),
          t
        );
      },
      As(e, o, r),
    );
  return (
    (s.width = s.right - s.left),
    (s.height = s.bottom - s.top),
    (s.x = s.left),
    (s.y = s.top),
    s
  );
}
function Ns() {
  return (Ns = e(() => {
    (q(), ys(), xs(), Ds(), Lo(), jo(), Do(), Y(), bo(), No(), wo(), ho());
  }))();
}
function Ps(e) {
  var t = e.reference,
    n = e.element,
    r = e.placement,
    i = r ? so(r) : null,
    a = r ? Zo(r) : null,
    o = t.x + t.width / 2 - n.width / 2,
    s = t.y + t.height / 2 - n.height / 2,
    c;
  switch (i) {
    case `top`:
      c = { x: o, y: t.y - n.height };
      break;
    case G:
      c = { x: o, y: t.y + t.height };
      break;
    case Va:
      c = { x: t.x + t.width, y: s };
      break;
    case K:
      c = { x: t.x - n.width, y: s };
      break;
    default:
      c = { x: t.x, y: t.y };
  }
  var l = i ? Ro(i) : null;
  if (l != null) {
    var u = l === `y` ? `height` : `width`;
    switch (a) {
      case Wa:
        c[l] = c[l] - (t[u] / 2 - n[u] / 2);
        break;
      case `end`:
        c[l] = c[l] + (t[u] / 2 - n[u] / 2);
    }
  }
  return c;
}
function Fs() {
  return (Fs = e(() => {
    q();
  }))();
}
function Is(e, t) {
  t === void 0 && (t = {});
  var n = t,
    r = n.placement,
    i = r === void 0 ? e.placement : r,
    a = n.strategy,
    o = a === void 0 ? e.strategy : a,
    s = n.boundary,
    c = s === void 0 ? Ga : s,
    l = n.rootBoundary,
    u = l === void 0 ? Ka : l,
    d = n.elementContext,
    f = d === void 0 ? qa : d,
    p = n.altBoundary,
    m = p !== void 0 && p,
    h = n.padding,
    g = h === void 0 ? 0 : h,
    _ = Uo(typeof g == `number` ? Go(g, Ua) : g),
    v = f === `popper` ? Ja : qa,
    y = e.rects.popper,
    b = e.elements[m ? v : f],
    x = Ms(co(b) ? b : b.contextElement || Ao(e.elements.popper), c, u, o),
    S = yo(e.elements.reference),
    C = Ps({ reference: S, element: y, strategy: `absolute`, placement: i }),
    w = Os(Object.assign({}, y, C)),
    T = f === `popper` ? w : S,
    E = {
      top: x.top - T.top + _.top,
      bottom: T.bottom - x.bottom + _.bottom,
      left: x.left - T.left + _.left,
      right: T.right - x.right + _.right,
    },
    D = e.modifiersData.offset;
  if (f === `popper` && D) {
    var O = D[i];
    Object.keys(E).forEach(function (e) {
      var t = [`right`, `bottom`].indexOf(e) >= 0 ? 1 : -1,
        n = [`top`, `bottom`].indexOf(e) >= 0 ? `y` : `x`;
      E[e] += O[n] * t;
    });
  }
  return E;
}
function Ls() {
  return (Ls = e(() => {
    (Ns(), jo(), bo(), Fs(), q(), Y(), Wo());
  }))();
}
function Rs(e, t) {
  t === void 0 && (t = {});
  var n = t,
    r = n.placement,
    i = n.boundary,
    a = n.rootBoundary,
    o = n.padding,
    s = n.flipVariations,
    c = n.allowedAutoPlacements,
    l = c === void 0 ? Xa : c,
    u = Zo(r),
    d = u
      ? s
        ? Ya
        : Ya.filter(function (e) {
            return Zo(e) === u;
          })
      : Ua,
    f = d.filter(function (e) {
      return l.indexOf(e) >= 0;
    });
  f.length === 0 && (f = d);
  var p = f.reduce(function (t, n) {
    return (
      (t[n] = Is(e, { placement: n, boundary: i, rootBoundary: a, padding: o })[
        so(n)
      ]),
      t
    );
  }, {});
  return Object.keys(p).sort(function (e, t) {
    return p[e] - p[t];
  });
}
function zs() {
  return (zs = e(() => {
    (q(), Ls());
  }))();
}
function Bs(e) {
  if (so(e) === `auto`) return [];
  var t = cs(e);
  return [ds(e), t, ds(t)];
}
function Vs(e) {
  var t = e.state,
    n = e.options,
    r = e.name;
  if (!t.modifiersData[r]._skip) {
    for (
      var i = n.mainAxis,
        a = i === void 0 || i,
        o = n.altAxis,
        s = o === void 0 || o,
        c = n.fallbackPlacements,
        l = n.padding,
        u = n.boundary,
        d = n.rootBoundary,
        f = n.altBoundary,
        p = n.flipVariations,
        m = p === void 0 || p,
        h = n.allowedAutoPlacements,
        g = t.options.placement,
        _ = so(g) === g,
        v = c || (_ || !m ? [cs(g)] : Bs(g)),
        y = [g].concat(v).reduce(function (e, n) {
          return e.concat(
            so(n) === `auto`
              ? Rs(t, {
                  placement: n,
                  boundary: u,
                  rootBoundary: d,
                  padding: l,
                  flipVariations: m,
                  allowedAutoPlacements: h,
                })
              : n,
          );
        }, []),
        b = t.rects.reference,
        x = t.rects.popper,
        S = new Map(),
        C = !0,
        w = y[0],
        T = 0;
      T < y.length;
      T++
    ) {
      var E = y[T],
        D = so(E),
        O = Zo(E) === Wa,
        k = [`top`, G].indexOf(D) >= 0,
        ee = k ? `width` : `height`,
        A = Is(t, {
          placement: E,
          boundary: u,
          rootBoundary: d,
          altBoundary: f,
          padding: l,
        }),
        j = k ? (O ? Va : K) : O ? G : `top`;
      b[ee] > x[ee] && (j = cs(j));
      var M = cs(j),
        N = [];
      if (
        (a && N.push(A[D] <= 0),
        s && N.push(A[j] <= 0, A[M] <= 0),
        N.every(function (e) {
          return e;
        }))
      ) {
        ((w = E), (C = !1));
        break;
      }
      S.set(E, N);
    }
    if (C)
      for (
        var te = m ? 3 : 1,
          ne = function (e) {
            var t = y.find(function (t) {
              var n = S.get(t);
              if (n)
                return n.slice(0, e).every(function (e) {
                  return e;
                });
            });
            if (t) return ((w = t), `break`);
          },
          P = te;
        P > 0 && ne(P) !== `break`;
        P--
      );
    t.placement !== w &&
      ((t.modifiersData[r]._skip = !0), (t.placement = w), (t.reset = !0));
  }
}
var Hs;
function Us() {
  return (Us = e(() => {
    (us(),
      ps(),
      Ls(),
      zs(),
      q(),
      (Hs = {
        name: `flip`,
        enabled: !0,
        phase: `main`,
        fn: Vs,
        requiresIfExists: [`offset`],
        data: { _skip: !1 },
      }));
  }))();
}
function Ws(e, t, n) {
  return (
    n === void 0 && (n = { x: 0, y: 0 }),
    {
      top: e.top - t.height - n.y,
      right: e.right - t.width + n.x,
      bottom: e.bottom - t.height + n.y,
      left: e.left - t.width - n.x,
    }
  );
}
function Gs(e) {
  return [`top`, Va, G, K].some(function (t) {
    return e[t] >= 0;
  });
}
function Ks(e) {
  var t = e.state,
    n = e.name,
    r = t.rects.reference,
    i = t.rects.popper,
    a = t.modifiersData.preventOverflow,
    o = Is(t, { elementContext: `reference` }),
    s = Is(t, { altBoundary: !0 }),
    c = Ws(o, r),
    l = Ws(s, i, a),
    u = Gs(c),
    d = Gs(l);
  ((t.modifiersData[n] = {
    referenceClippingOffsets: c,
    popperEscapeOffsets: l,
    isReferenceHidden: u,
    hasPopperEscaped: d,
  }),
    (t.attributes.popper = Object.assign({}, t.attributes.popper, {
      'data-popper-reference-hidden': u,
      'data-popper-escaped': d,
    })));
}
var qs;
function Js() {
  return (Js = e(() => {
    (q(),
      Ls(),
      (qs = {
        name: `hide`,
        enabled: !0,
        phase: `main`,
        requiresIfExists: [`preventOverflow`],
        fn: Ks,
      }));
  }))();
}
function Ys(e, t, n) {
  var r = so(e),
    i = [`left`, `top`].indexOf(r) >= 0 ? -1 : 1,
    a = typeof n == `function` ? n(Object.assign({}, t, { placement: e })) : n,
    o = a[0],
    s = a[1];
  return (
    (o ||= 0),
    (s = (s || 0) * i),
    [`left`, `right`].indexOf(r) >= 0 ? { x: s, y: o } : { x: o, y: s }
  );
}
function Xs(e) {
  var t = e.state,
    n = e.options,
    r = e.name,
    i = n.offset,
    a = i === void 0 ? [0, 0] : i,
    o = Xa.reduce(function (e, n) {
      return ((e[n] = Ys(n, t.rects, a)), e);
    }, {}),
    s = o[t.placement],
    c = s.x,
    l = s.y;
  (t.modifiersData.popperOffsets != null &&
    ((t.modifiersData.popperOffsets.x += c),
    (t.modifiersData.popperOffsets.y += l)),
    (t.modifiersData[r] = o));
}
var Zs;
function Qs() {
  return (Qs = e(() => {
    (q(),
      (Zs = {
        name: `offset`,
        enabled: !0,
        phase: `main`,
        requires: [`popperOffsets`],
        fn: Xs,
      }));
  }))();
}
function $s(e) {
  var t = e.state,
    n = e.name;
  t.modifiersData[n] = Ps({
    reference: t.rects.reference,
    element: t.rects.popper,
    strategy: `absolute`,
    placement: t.placement,
  });
}
var ec;
function tc() {
  return (tc = e(() => {
    (Fs(),
      (ec = {
        name: `popperOffsets`,
        enabled: !0,
        phase: `read`,
        fn: $s,
        data: {},
      }));
  }))();
}
function nc(e) {
  return e === `x` ? `y` : `x`;
}
function rc(e) {
  var t = e.state,
    n = e.options,
    r = e.name,
    i = n.mainAxis,
    a = i === void 0 || i,
    o = n.altAxis,
    s = o !== void 0 && o,
    c = n.boundary,
    l = n.rootBoundary,
    u = n.altBoundary,
    d = n.padding,
    f = n.tether,
    p = f === void 0 || f,
    m = n.tetherOffset,
    h = m === void 0 ? 0 : m,
    g = Is(t, { boundary: c, rootBoundary: l, padding: d, altBoundary: u }),
    _ = so(t.placement),
    v = Zo(t.placement),
    y = !v,
    b = Ro(_),
    x = nc(b),
    S = t.modifiersData.popperOffsets,
    C = t.rects.reference,
    w = t.rects.popper,
    T =
      typeof h == `function`
        ? h(Object.assign({}, t.rects, { placement: t.placement }))
        : h,
    E =
      typeof T == `number`
        ? { mainAxis: T, altAxis: T }
        : Object.assign({ mainAxis: 0, altAxis: 0 }, T),
    D = t.modifiersData.offset ? t.modifiersData.offset[t.placement] : null,
    O = { x: 0, y: 0 };
  if (S) {
    if (a) {
      var k = b === `y` ? `top` : K,
        ee = b === `y` ? G : Va,
        A = b === `y` ? `height` : `width`,
        j = S[b],
        M = j + g[k],
        N = j - g[ee],
        te = p ? -w[A] / 2 : 0,
        ne = v === `start` ? C[A] : w[A],
        P = v === `start` ? -w[A] : -C[A],
        re = t.elements.arrow,
        ie = p && re ? xo(re) : { width: 0, height: 0 },
        F = t.modifiersData[`arrow#persistent`]
          ? t.modifiersData[`arrow#persistent`].padding
          : Ho(),
        I = F[k],
        L = F[ee],
        R = zo(0, C[A], ie[A]),
        ae = y ? C[A] / 2 - te - R - I - E.mainAxis : ne - R - I - E.mainAxis,
        oe = y ? -C[A] / 2 + te + R + L + E.mainAxis : P + R + L + E.mainAxis,
        se = t.elements.arrow && Io(t.elements.arrow),
        ce = se ? (b === `y` ? se.clientTop || 0 : se.clientLeft || 0) : 0,
        le = D?.[b] ?? 0,
        z = j + ae - le - ce,
        B = j + oe - le,
        ue = zo(p ? po(M, z) : M, j, p ? fo(N, B) : N);
      ((S[b] = ue), (O[b] = ue - j));
    }
    if (s) {
      var de = b === `x` ? `top` : K,
        fe = b === `x` ? G : Va,
        V = S[x],
        pe = x === `y` ? `height` : `width`,
        me = V + g[de],
        he = V - g[fe],
        ge = [`top`, K].indexOf(_) !== -1,
        _e = D?.[x] ?? 0,
        ve = ge ? me : V - C[pe] - w[pe] - _e + E.altAxis,
        ye = ge ? V + C[pe] + w[pe] - _e - E.altAxis : he,
        be = p && ge ? Bo(ve, V, ye) : zo(p ? ve : me, V, p ? ye : he);
      ((S[x] = be), (O[x] = be - V));
    }
    t.modifiersData[r] = O;
  }
}
var ic;
function ac() {
  return (ac = e(() => {
    (q(),
      Vo(),
      So(),
      Lo(),
      Ls(),
      ho(),
      (ic = {
        name: `preventOverflow`,
        enabled: !0,
        phase: `main`,
        fn: rc,
        requiresIfExists: [`offset`],
      }));
  }))();
}
function oc(e) {
  return { scrollLeft: e.scrollLeft, scrollTop: e.scrollTop };
}
function sc(e) {
  return e === J(e) || !lo(e) ? ms(e) : oc(e);
}
function cc() {
  return (cc = e(() => {
    (hs(), Y());
  }))();
}
function lc(e) {
  var t = e.getBoundingClientRect(),
    n = mo(t.width) / e.offsetWidth || 1,
    r = mo(t.height) / e.offsetHeight || 1;
  return n !== 1 || r !== 1;
}
function uc(e, t, n) {
  n === void 0 && (n = !1);
  var r = lo(t),
    i = lo(t) && lc(t),
    a = Ao(t),
    o = yo(e, i, n),
    s = { scrollLeft: 0, scrollTop: 0 },
    c = { x: 0, y: 0 };
  return (
    (r || (!r && !n)) &&
      ((To(t) !== `body` || Ss(a)) && (s = sc(t)),
      lo(t)
        ? ((c = yo(t, !0)), (c.x += t.clientLeft), (c.y += t.clientTop))
        : a && (c.x = gs(a))),
    {
      x: o.left + s.scrollLeft - c.x,
      y: o.top + s.scrollTop - c.y,
      width: o.width,
      height: o.height,
    }
  );
}
function dc() {
  return (dc = e(() => {
    (bo(), cc(), Y(), _s(), jo(), Cs(), ho());
  }))();
}
function fc(e) {
  var t = new Map(),
    n = new Set(),
    r = [];
  e.forEach(function (e) {
    t.set(e.name, e);
  });
  function i(e) {
    (n.add(e.name),
      []
        .concat(e.requires || [], e.requiresIfExists || [])
        .forEach(function (e) {
          if (!n.has(e)) {
            var r = t.get(e);
            r && i(r);
          }
        }),
      r.push(e));
  }
  return (
    e.forEach(function (e) {
      n.has(e.name) || i(e);
    }),
    r
  );
}
function pc(e) {
  var t = fc(e);
  return oo.reduce(function (e, n) {
    return e.concat(
      t.filter(function (e) {
        return e.phase === n;
      }),
    );
  }, []);
}
function mc() {
  return (mc = e(() => {
    q();
  }))();
}
function hc(e) {
  var t;
  return function () {
    return (
      (t ||= new Promise(function (n) {
        Promise.resolve().then(function () {
          ((t = void 0), n(e()));
        });
      })),
      t
    );
  };
}
function gc(e) {
  var t = e.reduce(function (e, t) {
    var n = e[t.name];
    return (
      (e[t.name] = n
        ? Object.assign({}, n, t, {
            options: Object.assign({}, n.options, t.options),
            data: Object.assign({}, n.data, t.data),
          })
        : t),
      e
    );
  }, {});
  return Object.keys(t).map(function (e) {
    return t[e];
  });
}
function _c() {
  return ![...arguments].some(function (e) {
    return !(e && typeof e.getBoundingClientRect == `function`);
  });
}
function vc(e) {
  e === void 0 && (e = {});
  var t = e,
    n = t.defaultModifiers,
    r = n === void 0 ? [] : n,
    i = t.defaultOptions,
    a = i === void 0 ? yc : i;
  return function (e, t, n) {
    n === void 0 && (n = a);
    var i = {
        placement: `bottom`,
        orderedModifiers: [],
        options: Object.assign({}, yc, a),
        modifiersData: {},
        elements: { reference: e, popper: t },
        attributes: {},
        styles: {},
      },
      o = [],
      s = !1,
      c = {
        state: i,
        setOptions: function (n) {
          var o = typeof n == `function` ? n(i.options) : n;
          (u(),
            (i.options = Object.assign({}, a, i.options, o)),
            (i.scrollParents = {
              reference: co(e)
                ? Es(e)
                : e.contextElement
                  ? Es(e.contextElement)
                  : [],
              popper: Es(t),
            }));
          var s = pc(gc([].concat(r, i.options.modifiers)));
          return (
            (i.orderedModifiers = s.filter(function (e) {
              return e.enabled;
            })),
            l(),
            c.update()
          );
        },
        forceUpdate: function () {
          if (!s) {
            var e = i.elements,
              t = e.reference,
              n = e.popper;
            if (_c(t, n)) {
              ((i.rects = {
                reference: uc(t, Io(n), i.options.strategy === `fixed`),
                popper: xo(n),
              }),
                (i.reset = !1),
                (i.placement = i.options.placement),
                i.orderedModifiers.forEach(function (e) {
                  return (i.modifiersData[e.name] = Object.assign({}, e.data));
                }));
              for (var r = 0; r < i.orderedModifiers.length; r++)
                if (i.reset === !0) ((i.reset = !1), (r = -1));
                else {
                  var a = i.orderedModifiers[r],
                    o = a.fn,
                    l = a.options,
                    u = l === void 0 ? {} : l,
                    d = a.name;
                  typeof o == `function` &&
                    (i =
                      o({ state: i, options: u, name: d, instance: c }) || i);
                }
            }
          }
        },
        update: hc(function () {
          return new Promise(function (e) {
            (c.forceUpdate(), e(i));
          });
        }),
        destroy: function () {
          (u(), (s = !0));
        },
      };
    if (!_c(e, t)) return c;
    c.setOptions(n).then(function (e) {
      !s && n.onFirstUpdate && n.onFirstUpdate(e);
    });
    function l() {
      i.orderedModifiers.forEach(function (e) {
        var t = e.name,
          n = e.options,
          r = n === void 0 ? {} : n,
          a = e.effect;
        if (typeof a == `function`) {
          var s = a({ state: i, name: t, instance: c, options: r });
          o.push(s || function () {});
        }
      });
    }
    function u() {
      (o.forEach(function (e) {
        return e();
      }),
        (o = []));
    }
    return c;
  };
}
var yc;
function bc() {
  return (bc = e(() => {
    (dc(),
      So(),
      Ds(),
      Lo(),
      mc(),
      Y(),
      (yc = { placement: `bottom`, modifiers: [], strategy: `absolute` }));
  }))();
}
var xc;
function Sc() {
  return (Sc = e(() => {
    (Xo(),
      rs(),
      ss(),
      Us(),
      Js(),
      Qs(),
      tc(),
      ac(),
      bc(),
      (xc = vc({ defaultModifiers: [qs, ec, ns, os, Zs, Hs, ic, Yo] })));
  }))();
}
function Cc(e, t) {
  if (e == null) return {};
  var n = {};
  for (var r in e)
    if ({}.hasOwnProperty.call(e, r)) {
      if (t.indexOf(r) >= 0) continue;
      n[r] = e[r];
    }
  return n;
}
function wc(e, t, n = {}) {
  let {
      enabled: r = !0,
      placement: i = `bottom`,
      strategy: a = `absolute`,
      modifiers: o = kc,
    } = n,
    s = Cc(n, Ec),
    c = (0, Tc.useRef)(o),
    l = (0, Tc.useRef)(),
    u = (0, Tc.useCallback)(() => {
      var e;
      (e = l.current) == null || e.update();
    }, []),
    d = (0, Tc.useCallback)(() => {
      var e;
      (e = l.current) == null || e.forceUpdate();
    }, []),
    [f, p] = Ra(
      (0, Tc.useState)({
        placement: i,
        update: u,
        forceUpdate: d,
        attributes: {},
        styles: { popper: {}, arrow: {} },
      }),
    ),
    m = (0, Tc.useMemo)(
      () => ({
        name: `updateStateModifier`,
        enabled: !0,
        phase: `write`,
        requires: [`computeStyles`],
        fn: ({ state: e }) => {
          let t = {},
            n = {};
          (Object.keys(e.elements).forEach((r) => {
            ((t[r] = e.styles[r]), (n[r] = e.attributes[r]));
          }),
            p({
              state: e,
              styles: t,
              attributes: n,
              update: u,
              forceUpdate: d,
              placement: e.placement,
            }));
        },
      }),
      [u, d, p],
    ),
    h = (0, Tc.useMemo)(
      () => (Fa(c.current, o) || (c.current = o), c.current),
      [o],
    );
  return (
    (0, Tc.useEffect)(() => {
      l.current &&
        r &&
        l.current.setOptions({
          placement: i,
          strategy: a,
          modifiers: [...h, m, Dc],
        });
    }, [a, i, m, r, h]),
    (0, Tc.useEffect)(() => {
      if (r && e != null && t != null)
        return (
          (l.current = xc(
            e,
            t,
            Object.assign({}, s, {
              placement: i,
              strategy: a,
              modifiers: [...h, Oc, m],
            }),
          )),
          () => {
            l.current != null &&
              (l.current.destroy(),
              (l.current = void 0),
              p((e) =>
                Object.assign({}, e, {
                  attributes: {},
                  styles: { popper: {} },
                }),
              ));
          }
        );
    }, [r, e, t]),
    f
  );
}
var Tc, Ec, Dc, Oc, kc;
function Ac() {
  return (Ac = e(() => {
    ((Tc = a()),
      La(),
      Ba(),
      Sc(),
      (Ec = [`enabled`, `placement`, `strategy`, `modifiers`]),
      (Dc = {
        name: `applyStyles`,
        enabled: !1,
        phase: `afterWrite`,
        fn: () => void 0,
      }),
      (Oc = {
        name: `ariaDescribedBy`,
        enabled: !0,
        phase: `afterWrite`,
        effect:
          ({ state: e }) =>
          () => {
            let { reference: t, popper: n } = e.elements;
            if (`removeAttribute` in t) {
              let e = (t.getAttribute(`aria-describedby`) || ``)
                .split(`,`)
                .filter((e) => e.trim() !== n.id);
              e.length
                ? t.setAttribute(`aria-describedby`, e.join(`,`))
                : t.removeAttribute(`aria-describedby`);
            }
          },
        fn: ({ state: e }) => {
          let { popper: t, reference: n } = e.elements,
            r = t.getAttribute(`role`)?.toLowerCase();
          if (t.id && r === `tooltip` && `setAttribute` in n) {
            let e = n.getAttribute(`aria-describedby`);
            if (e && e.split(`,`).indexOf(t.id) !== -1) return;
            n.setAttribute(`aria-describedby`, e ? `${e},${t.id}` : t.id);
          }
        },
      }),
      (kc = []));
  }))();
}
function jc(e, t) {
  if (e.contains) return e.contains(t);
  if (e.compareDocumentPosition)
    return e === t || !!(e.compareDocumentPosition(t) & 16);
}
var Mc = n((e, t) => {
  t.exports = function () {};
});
function Nc(e) {
  return e.button === 0;
}
function Pc(e) {
  return !!(e.metaKey || e.altKey || e.ctrlKey || e.shiftKey);
}
function Fc(e, t = Rc, { disabled: n, clickTrigger: r = `click` } = {}) {
  let i = (0, Ic.useRef)(!1),
    a = (0, Ic.useRef)(!1),
    o = (0, Ic.useCallback)(
      (t) => {
        let n = zc(e);
        ((0, Lc.default)(
          !!n,
          `ClickOutside captured a close event but does not have a ref to compare it to. useClickOutside(), should be passed a ref that resolves to a DOM node`,
        ),
          (i.current = !n || Pc(t) || !Nc(t) || !!jc(n, t.target) || a.current),
          (a.current = !1));
      },
      [e],
    ),
    s = U((t) => {
      let n = zc(e);
      n && jc(n, t.target) ? (a.current = !0) : (a.current = !1);
    }),
    c = U((e) => {
      i.current || t(e);
    });
  (0, Ic.useEffect)(() => {
    if (n || e == null) return;
    let t = te(zc(e)),
      i = t.defaultView || window,
      a = i.event ?? i.parent?.event,
      l = null;
    Bc[r] && (l = He(t, Bc[r], s, !0));
    let u = He(t, r, o, !0),
      d = He(t, r, (e) => {
        e === a ? (a = void 0) : c(e);
      }),
      f = [];
    return (
      `ontouchstart` in t.documentElement &&
        (f = [].slice.call(t.body.children).map((e) => He(e, `mousemove`, Rc))),
      () => {
        (l?.(), u(), d(), f.forEach((e) => e()));
      }
    );
  }, [e, n, r, o, s, c]);
}
var Ic, Lc, Rc, zc, Bc;
function Vc() {
  return (Vc = e(() => {
    (Ue(),
      (Ic = a()),
      W(),
      (Lc = t(Mc())),
      (Rc = () => {}),
      (zc = (e) => e && (`current` in e ? e.current : e)),
      (Bc = {
        click: `mousedown`,
        mouseup: `mousedown`,
        pointerup: `pointerdown`,
      }));
  }))();
}
function Hc(e) {
  let t = {};
  return Array.isArray(e)
    ? (e?.forEach((e) => {
        t[e.name] = e;
      }),
      t)
    : e || t;
}
function Uc(e = {}) {
  return Array.isArray(e)
    ? e
    : Object.keys(e).map((t) => ((e[t].name = t), e[t]));
}
function Wc({
  enabled: e,
  enableEvents: t,
  placement: n,
  flip: r,
  offset: i,
  fixed: a,
  containerPadding: o,
  arrowElement: s,
  popperConfig: c = {},
}) {
  let l = Hc(c.modifiers);
  return Object.assign({}, c, {
    placement: n,
    enabled: e,
    strategy: a ? `fixed` : c.strategy,
    modifiers: Uc(
      Object.assign({}, l, {
        eventListeners: { enabled: t, options: l.eventListeners?.options },
        preventOverflow: Object.assign({}, l.preventOverflow, {
          options: o
            ? Object.assign({ padding: o }, l.preventOverflow?.options)
            : l.preventOverflow?.options,
        }),
        offset: { options: Object.assign({ offset: i }, l.offset?.options) },
        arrow: Object.assign({}, l.arrow, {
          enabled: !!s,
          options: Object.assign({}, l.arrow?.options, { element: s }),
        }),
        flip: Object.assign({ enabled: !!r }, l.flip),
      }),
    ),
  });
}
function Gc() {
  return (Gc = e(() => {}))();
}
function Kc(e, t) {
  if (e == null) return {};
  var n = {};
  for (var r in e)
    if ({}.hasOwnProperty.call(e, r)) {
      if (t.indexOf(r) >= 0) continue;
      n[r] = e[r];
    }
  return n;
}
function qc(e = {}) {
  let t = (0, Yc.useContext)(Ma),
    [n, r] = On(),
    i = (0, Yc.useRef)(!1),
    {
      flip: a,
      offset: o,
      rootCloseEvent: s,
      fixed: c = !1,
      placement: l,
      popperConfig: u = {},
      enableEventListeners: d = !0,
      usePopper: f = !!t,
    } = e,
    p = t?.show == null ? !!e.show : t.show;
  p && !i.current && (i.current = !0);
  let m = (e) => {
      t?.toggle(!1, e);
    },
    { placement: h, setMenu: g, menuElement: _, toggleElement: v } = t || {},
    y = wc(
      v,
      _,
      Wc({
        placement: l || h || `bottom-start`,
        enabled: f,
        enableEvents: d ?? p,
        offset: o,
        flip: a,
        fixed: c,
        arrowElement: n,
        popperConfig: u,
      }),
    ),
    b = Object.assign(
      { ref: g || Qc, 'aria-labelledby': v?.id },
      y.attributes.popper,
      { style: y.styles.popper },
    ),
    x = {
      show: p,
      placement: h,
      hasShown: i.current,
      toggle: t?.toggle,
      popper: f ? y : null,
      arrowProps: f
        ? Object.assign({ ref: r }, y.attributes.arrow, {
            style: y.styles.arrow,
          })
        : {},
    };
  return (Fc(_, m, { clickTrigger: s, disabled: !p }), [b, x]);
}
function Jc(e) {
  let { children: t, usePopper: n = !0 } = e,
    r = Kc(e, Zc),
    [i, a] = qc(Object.assign({}, r, { usePopper: n }));
  return (0, Xc.jsx)(Xc.Fragment, { children: t(i, a) });
}
var Yc, Xc, Zc, Qc;
function $c() {
  return ($c = e(() => {
    ((Yc = a()),
      a(),
      An(),
      Na(),
      Ac(),
      Vc(),
      Gc(),
      (Xc = r()),
      (Zc = [`children`, `usePopper`]),
      (Qc = () => {}),
      (Jc.displayName = `DropdownMenu`));
  }))();
}
function el(e = !1) {
  let t = (0, X.useContext)(cl),
    n = (0, X.useRef)(null);
  if (n.current === null && !e) {
    let e =
      X.default.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED
        ?.ReactCurrentOwner?.current;
    if (e) {
      let n = ul.get(e);
      n == null
        ? ul.set(e, { id: t.current, state: e.memoizedState })
        : e.memoizedState !== n.state && ((t.current = n.id), ul.delete(e));
    }
    n.current = ++t.current;
  }
  return n.current;
}
function tl(e) {
  let t = (0, X.useContext)(cl),
    n = el(!!e),
    r = `react-aria${t.prefix}`;
  return e || `${r}-${n}`;
}
function nl(e) {
  let t = X.useId(),
    [n] = (0, X.useState)(ol()),
    r = n ? `react-aria` : `react-aria${sl.prefix}`;
  return e || `${r}-${t}`;
}
function rl() {
  return !1;
}
function il() {
  return !0;
}
function al(e) {
  return () => {};
}
function ol() {
  return typeof X.useSyncExternalStore == `function`
    ? X.useSyncExternalStore(al, rl, il)
    : (0, X.useContext)(ll);
}
var X, sl, cl, ll, ul, dl;
function fl() {
  return (fl = e(() => {
    ((X = t(a(), 1)),
      (sl = { prefix: String(Math.round(Math.random() * 1e10)), current: 0 }),
      (cl = X.createContext(sl)),
      (ll = X.createContext(!1)),
      typeof window < `u` && window.document && window.document.createElement,
      (ul = new WeakMap()),
      (dl = typeof X.useId == `function` ? nl : tl));
  }))();
}
function pl() {
  let e = dl(),
    {
      show: t = !1,
      toggle: n = vl,
      setToggle: r,
      menuElement: i,
    } = (0, hl.useContext)(Ma) || {},
    a = (0, hl.useCallback)(
      (e) => {
        n(!t, e);
      },
      [t, n],
    ),
    o = { id: e, ref: r || vl, onClick: a, 'aria-expanded': !!t };
  return (i && _l(i) && (o[`aria-haspopup`] = !0), [o, { show: t, toggle: n }]);
}
function ml({ children: e }) {
  let [t, n] = pl();
  return (0, gl.jsx)(gl.Fragment, { children: e(t, n) });
}
var hl, gl, _l, vl;
function yl() {
  return (yl = e(() => {
    ((hl = a()),
      a(),
      fl(),
      Na(),
      (gl = r()),
      (_l = (e) => e.getAttribute(`role`)?.toLowerCase() === `menu`),
      (vl = () => {}),
      (ml.displayName = `DropdownToggle`));
  }))();
}
var bl, Z, xl;
function Sl() {
  return (Sl = e(() => {
    ((bl = t(a())),
      (Z = bl.createContext(null)),
      (xl = (e, t = null) => (e == null ? t || null : String(e))));
  }))();
}
var Cl, wl;
function Tl() {
  return (Tl = e(() => {
    ((Cl = t(a())),
      (wl = Cl.createContext(null)),
      (wl.displayName = `NavContext`));
  }))();
}
function El(e) {
  return `${Ol}${e}`;
}
function Dl(e) {
  return `${kl}${e}`;
}
var Ol, kl;
function Al() {
  return (Al = e(() => {
    ((Ol = `data-rr-ui-`), (kl = `rrUi`));
  }))();
}
function jl(e, t) {
  if (e == null) return {};
  var n = {};
  for (var r in e)
    if ({}.hasOwnProperty.call(e, r)) {
      if (t.indexOf(r) >= 0) continue;
      n[r] = e[r];
    }
  return n;
}
function Ml({ key: e, href: t, active: n, disabled: r, onClick: i }) {
  let a = (0, Pl.useContext)(Z),
    { activeKey: o } = (0, Pl.useContext)(wl) || {},
    s = xl(e, t),
    c = n == null && e != null ? xl(o) === s : n;
  return [
    {
      onClick: U((e) => {
        r || (i?.(e), a && !e.isPropagationStopped() && a(s, e));
      }),
      'aria-disabled': r || void 0,
      'aria-selected': c,
      [El(`dropdown-item`)]: ``,
    },
    { isActive: c },
  ];
}
var Nl, Pl, Fl, Il, Ll;
function Rl() {
  return (Rl = e(() => {
    ((Nl = t(a())),
      (Pl = a()),
      W(),
      Sl(),
      Tl(),
      ur(),
      Al(),
      (Fl = r()),
      (Il = [`eventKey`, `disabled`, `onClick`, `active`, `as`]),
      (Ll = Nl.forwardRef((e, t) => {
        let { eventKey: n, disabled: r, onClick: i, active: a, as: o = lr } = e,
          s = jl(e, Il),
          [c] = Ml({
            key: n,
            href: s.href,
            disabled: r,
            onClick: i,
            active: a,
          });
        return (0, Fl.jsx)(o, Object.assign({}, s, { ref: t }, c));
      })),
      (Ll.displayName = `DropdownItem`));
  }))();
}
function zl() {
  return (0, Bl.useContext)(Vl);
}
var Bl, Vl;
function Hl() {
  return (Hl = e(() => {
    ((Bl = a()),
      Pe(),
      (Vl = (0, Bl.createContext)(Ne ? window : void 0)),
      Vl.Provider);
  }))();
}
function Ul() {
  let e = Oa(),
    t = (0, Q.useRef)(null);
  return [
    t,
    (0, Q.useCallback)(
      (n) => {
        ((t.current = n), e());
      },
      [e],
    ),
  ];
}
function Wl({
  defaultShow: e,
  show: t,
  onSelect: n,
  onToggle: r,
  itemSelector: i = `* [${El(`dropdown-item`)}]`,
  focusFirstItemOnShow: a,
  placement: o = `bottom-start`,
  children: s,
}) {
  let c = zl(),
    [l, u] = Ta(t, e, r),
    [d, f] = Ul(),
    p = d.current,
    [m, h] = Ul(),
    g = m.current,
    _ = Kn(l),
    v = (0, Q.useRef)(null),
    y = (0, Q.useRef)(!1),
    b = (0, Q.useContext)(Z),
    x = (0, Q.useCallback)(
      (e, t, n = t?.type) => {
        u(e, { originalEvent: t, source: n });
      },
      [u],
    ),
    S = U((e, t) => {
      (n?.(e, t), x(!1, t, `select`), t.isPropagationStopped() || b?.(e, t));
    }),
    C = (0, Q.useMemo)(
      () => ({
        toggle: x,
        placement: o,
        show: l,
        menuElement: p,
        toggleElement: g,
        setMenu: f,
        setToggle: h,
      }),
      [x, o, l, p, g, f, h],
    );
  p && _ && !l && (y.current = p.contains(p.ownerDocument.activeElement));
  let w = U(() => {
      g && g.focus && g.focus();
    }),
    T = U(() => {
      let e = v.current,
        t = a;
      if (
        ((t ??= d.current && _l(d.current) ? `keyboard` : !1),
        t === !1 || (t === `keyboard` && !/^key.+$/.test(e)))
      )
        return;
      let n = Sa(d.current, i)[0];
      n && n.focus && n.focus();
    });
  ((0, Q.useEffect)(() => {
    l ? T() : y.current && ((y.current = !1), w());
  }, [l, y, w, T]),
    (0, Q.useEffect)(() => {
      v.current = null;
    }));
  let E = (e, t) => {
    if (!d.current) return null;
    let n = Sa(d.current, i),
      r = n.indexOf(e) + t;
    return ((r = Math.max(0, Math.min(r, n.length))), n[r]);
  };
  return (
    Fn(
      (0, Q.useCallback)(() => c.document, [c]),
      `keydown`,
      (e) => {
        let { key: t } = e,
          n = e.target,
          r = d.current?.contains(n),
          i = m.current?.contains(n);
        if (
          (/input|textarea/i.test(n.tagName) &&
            (t === ` ` ||
              (t !== `Escape` && r) ||
              (t === `Escape` && n.type === `search`))) ||
          (!r && !i) ||
          (t === `Tab` && (!d.current || !l))
        )
          return;
        v.current = e.type;
        let a = { originalEvent: e, source: e.type };
        switch (t) {
          case `ArrowUp`: {
            let t = E(n, -1);
            (t && t.focus && t.focus(), e.preventDefault());
            return;
          }
          case `ArrowDown`:
            if ((e.preventDefault(), !l)) u(!0, a);
            else {
              let e = E(n, 1);
              e && e.focus && e.focus();
            }
            return;
          case `Tab`:
            Fe(
              n.ownerDocument,
              `keyup`,
              (e) => {
                var t;
                ((e.key === `Tab` && !e.target) ||
                  !((t = d.current) != null && t.contains(e.target))) &&
                  u(!1, a);
              },
              { once: !0 },
            );
            break;
          case `Escape`:
            (t === `Escape` && (e.preventDefault(), e.stopPropagation()),
              u(!1, a));
        }
      },
    ),
    (0, Gl.jsx)(Z.Provider, {
      value: S,
      children: (0, Gl.jsx)(Ma.Provider, { value: C, children: s }),
    })
  );
}
var Q, Gl;
function Kl() {
  return (Kl = e(() => {
    (wa(),
      ze(),
      (Q = a()),
      a(),
      Da(),
      Jn(),
      Aa(),
      Ln(),
      W(),
      Na(),
      $c(),
      yl(),
      Rl(),
      Sl(),
      Al(),
      Hl(),
      (Gl = r()),
      (Wl.displayName = `Dropdown`),
      (Wl.Menu = Jc),
      (Wl.Toggle = ml),
      (Wl.Item = Ll));
  }))();
}
var ql, Jl;
function Yl() {
  return (Yl = e(() => {
    ((ql = t(a())),
      (Jl = ql.createContext({})),
      (Jl.displayName = `DropdownContext`));
  }))();
}
var Xl, Zl, Ql, $l;
function eu() {
  return (eu = e(() => {
    ((Xl = t(a())),
      (Zl = t(o())),
      N(),
      (Ql = r()),
      ($l = Xl.forwardRef(
        (
          {
            className: e,
            bsPrefix: t,
            as: n = `hr`,
            role: r = `separator`,
            ...i
          },
          a,
        ) => (
          (t = w(t, `dropdown-divider`)),
          (0, Ql.jsx)(n, {
            ref: a,
            className: (0, Zl.default)(e, t),
            role: r,
            ...i,
          })
        ),
      )),
      ($l.displayName = `DropdownDivider`));
  }))();
}
var tu, nu, ru, iu;
function au() {
  return (au = e(() => {
    ((tu = t(a())),
      (nu = t(o())),
      N(),
      (ru = r()),
      (iu = tu.forwardRef(
        (
          {
            className: e,
            bsPrefix: t,
            as: n = `div`,
            role: r = `heading`,
            ...i
          },
          a,
        ) => (
          (t = w(t, `dropdown-header`)),
          (0, ru.jsx)(n, {
            ref: a,
            className: (0, nu.default)(e, t),
            role: r,
            ...i,
          })
        ),
      )),
      (iu.displayName = `DropdownHeader`));
  }))();
}
var ou, su, cu, lu;
function uu() {
  return (uu = e(() => {
    ((ou = t(o())),
      (su = t(a())),
      Rl(),
      _r(),
      N(),
      (cu = r()),
      (lu = su.forwardRef(
        (
          {
            bsPrefix: e,
            className: t,
            eventKey: n,
            disabled: r = !1,
            onClick: i,
            active: a,
            as: o = gr,
            ...s
          },
          c,
        ) => {
          let l = w(e, `dropdown-item`),
            [u, d] = Ml({
              key: n,
              href: s.href,
              disabled: r,
              onClick: i,
              active: a,
            });
          return (0, cu.jsx)(o, {
            ...s,
            ...u,
            ref: c,
            className: (0, ou.default)(
              t,
              l,
              d.isActive && `active`,
              r && `disabled`,
            ),
          });
        },
      )),
      (lu.displayName = `DropdownItem`));
  }))();
}
var du, fu, pu, mu;
function hu() {
  return (hu = e(() => {
    ((du = t(a())),
      (fu = t(o())),
      N(),
      (pu = r()),
      (mu = du.forwardRef(
        ({ className: e, bsPrefix: t, as: n = `span`, ...r }, i) => (
          (t = w(t, `dropdown-item-text`)),
          (0, pu.jsx)(n, { ref: i, className: (0, fu.default)(e, t), ...r })
        ),
      )),
      (mu.displayName = `DropdownItemText`));
  }))();
}
var gu, _u, vu, yu;
function bu() {
  return (bu = e(() => {
    ((gu = a()),
      (_u =
        typeof global < `u` &&
        global.navigator &&
        global.navigator.product === `ReactNative`),
      (vu = typeof document < `u`),
      (yu = vu || _u ? gu.useLayoutEffect : gu.useEffect));
  }))();
}
var xu, Su;
function Cu() {
  return (Cu = e(() => {
    ((xu = t(a())),
      (Su = xu.createContext(null)),
      (Su.displayName = `InputGroupContext`));
  }))();
}
var wu, Tu;
function Eu() {
  return (Eu = e(() => {
    ((wu = t(a())),
      (Tu = wu.createContext(null)),
      (Tu.displayName = `NavbarContext`));
  }))();
}
function Du(e, t) {
  return e;
}
function Ou() {
  return (Ou = e(() => {
    (l(), a(), at());
  }))();
}
function ku(e, t, n) {
  let r = n ? `top-end` : `top-start`,
    i = n ? `top-start` : `top-end`,
    a = n ? `bottom-end` : `bottom-start`,
    o = n ? `bottom-start` : `bottom-end`,
    s = n ? `right-start` : `left-start`,
    c = n ? `right-end` : `left-end`,
    l = n ? `left-start` : `right-start`,
    u = n ? `left-end` : `right-end`,
    d = e ? o : a;
  return (
    t === `up`
      ? (d = e ? i : r)
      : t === `end`
        ? (d = e ? u : l)
        : t === `start`
          ? (d = e ? c : s)
          : t === `down-centered`
            ? (d = `bottom`)
            : t === `up-centered` && (d = `top`),
    d
  );
}
var Au, ju, Mu, Nu, Pu;
function Fu() {
  return (Fu = e(() => {
    ((Au = t(o())),
      (ju = t(a())),
      (Mu = a()),
      $c(),
      bu(),
      at(),
      Mc(),
      Yl(),
      Cu(),
      Eu(),
      N(),
      Ou(),
      (Nu = r()),
      (Pu = ju.forwardRef(
        (
          {
            bsPrefix: e,
            className: t,
            align: n,
            rootCloseEvent: r,
            flip: i = !0,
            show: a,
            renderOnMount: o,
            as: s = `div`,
            popperConfig: c,
            variant: l,
            ...u
          },
          d,
        ) => {
          let f = !1,
            p = (0, Mu.useContext)(Tu),
            m = w(e, `dropdown-menu`),
            { align: h, drop: g, isRTL: _ } = (0, Mu.useContext)(Jl);
          n ||= h;
          let v = (0, Mu.useContext)(Su),
            y = [];
          if (n) {
            if (typeof n == `object`) {
              let e = Object.keys(n);
              if (e.length) {
                let t = e[0],
                  r = n[t];
                ((f = r === `start`), y.push(`${m}-${t}-${r}`));
              }
            } else n === `end` && (f = !0);
          }
          let b = ku(f, g, _),
            [x, { hasShown: S, popper: C, show: T, toggle: E }] = qc({
              flip: i,
              rootCloseEvent: r,
              show: a,
              usePopper: !p && y.length === 0,
              offset: [0, 2],
              popperConfig: c,
              placement: b,
            });
          if (
            ((x.ref = nt(Du(d, `DropdownMenu`), x.ref)),
            yu(() => {
              T && C?.update();
            }, [T]),
            !S && !o && !v)
          )
            return null;
          typeof s != `string` &&
            ((x.show = T), (x.close = () => E?.(!1)), (x.align = n));
          let D = u.style;
          return (
            C != null &&
              C.placement &&
              ((D = { ...u.style, ...x.style }),
              (u[`x-placement`] = C.placement)),
            (0, Nu.jsx)(s, {
              ...u,
              ...x,
              style: D,
              ...((y.length || p) && { 'data-bs-popper': `static` }),
              className: (0, Au.default)(
                t,
                m,
                T && `show`,
                f && `${m}-end`,
                l && `${m}-${l}`,
                ...y,
              ),
            })
          );
        },
      )),
      (Pu.displayName = `DropdownMenu`));
  }))();
}
var Iu, Lu, Ru, zu, Bu;
function Vu() {
  return (Vu = e(() => {
    (at(),
      Na(),
      yl(),
      (Iu = t(o())),
      (Lu = t(a())),
      (Ru = a()),
      Qr(),
      N(),
      Ou(),
      (zu = r()),
      (Bu = Lu.forwardRef(
        (
          {
            bsPrefix: e,
            split: t,
            className: n,
            childBsPrefix: r,
            as: i = Zr,
            ...a
          },
          o,
        ) => {
          let s = w(e, `dropdown-toggle`),
            c = (0, Ru.useContext)(Ma);
          r !== void 0 && (a.bsPrefix = r);
          let [l] = pl();
          return (
            (l.ref = nt(l.ref, Du(o, `DropdownToggle`))),
            (0, zu.jsx)(i, {
              className: (0, Iu.default)(
                n,
                s,
                t && `${s}-split`,
                c?.show && `show`,
              ),
              ...l,
              ...a,
            })
          );
        },
      )),
      (Bu.displayName = `DropdownToggle`));
  }))();
}
var Hu, Uu, Wu, Gu, Ku, qu;
function Ju() {
  return (Ju = e(() => {
    ((Hu = t(o())),
      (Uu = t(a())),
      (Wu = a()),
      Kl(),
      C(),
      gn(),
      Yl(),
      eu(),
      au(),
      uu(),
      hu(),
      Fu(),
      Vu(),
      Cu(),
      N(),
      (Gu = r()),
      (Ku = Uu.forwardRef((e, t) => {
        let {
            bsPrefix: n,
            drop: r = `down`,
            show: i,
            className: a,
            align: o = `start`,
            onSelect: s,
            onToggle: c,
            focusFirstItemOnShow: l,
            as: u = `div`,
            navbar: d,
            autoClose: f = !0,
            ...p
          } = h(e, { show: `onToggle` }),
          m = (0, Wu.useContext)(Su),
          g = w(n, `dropdown`),
          _ = D(),
          v = (e) =>
            f === !1
              ? e === `click`
              : f === `inside`
                ? e !== `rootClose`
                : f !== `outside` || e !== `select`,
          y = mn((e, t) => {
            var n;
            ((n = t.originalEvent) != null &&
              (n = n.target) != null &&
              n.classList.contains(`dropdown-toggle`) &&
              t.source === `mousedown`) ||
              (t.originalEvent.currentTarget === document &&
                (t.source !== `keydown` || t.originalEvent.key === `Escape`) &&
                (t.source = `rootClose`),
              v(t.source) && c?.(e, t));
          }),
          b = ku(o === `end`, r, _),
          x = (0, Wu.useMemo)(
            () => ({ align: o, drop: r, isRTL: _ }),
            [o, r, _],
          ),
          S = {
            down: g,
            'down-centered': `${g}-center`,
            up: `dropup`,
            'up-centered': `dropup-center dropup`,
            end: `dropend`,
            start: `dropstart`,
          };
        return (0, Gu.jsx)(Jl.Provider, {
          value: x,
          children: (0, Gu.jsx)(Wl, {
            placement: b,
            show: i,
            onSelect: s,
            onToggle: y,
            focusFirstItemOnShow: l,
            itemSelector: `.${g}-item:not(.disabled):not(:disabled)`,
            children: m
              ? p.children
              : (0, Gu.jsx)(u, {
                  ...p,
                  ref: t,
                  className: (0, Hu.default)(a, i && `show`, S[r]),
                }),
          }),
        });
      })),
      (Ku.displayName = `Dropdown`),
      (qu = Object.assign(Ku, {
        Toggle: Bu,
        Menu: Pu,
        Item: lu,
        ItemText: mu,
        Divider: $l,
        Header: iu,
      })));
  }))();
}
var Yu, Xu, Zu, Qu, $u, ed;
function td() {
  return (td = e(() => {
    ((Yu = t(o())),
      (Xu = t(a())),
      (Zu = t(fe())),
      (Qu = r()),
      ($u = {
        type: Zu.default.string,
        tooltip: Zu.default.bool,
        as: Zu.default.elementType,
      }),
      (ed = Xu.forwardRef(
        (
          {
            as: e = `div`,
            className: t,
            type: n = `valid`,
            tooltip: r = !1,
            ...i
          },
          a,
        ) =>
          (0, Qu.jsx)(e, {
            ...i,
            ref: a,
            className: (0, Yu.default)(t, `${n}-${r ? `tooltip` : `feedback`}`),
          }),
      )),
      (ed.displayName = `Feedback`),
      (ed.propTypes = $u));
  }))();
}
var nd, rd;
function id() {
  return (id = e(() => {
    ((nd = t(a())), (rd = nd.createContext({})));
  }))();
}
var ad, od, sd, cd, ld;
function ud() {
  return (ud = e(() => {
    ((ad = t(o())),
      (od = t(a())),
      (sd = a()),
      id(),
      N(),
      (cd = r()),
      (ld = od.forwardRef(
        (
          {
            id: e,
            bsPrefix: t,
            className: n,
            type: r = `checkbox`,
            isValid: i = !1,
            isInvalid: a = !1,
            as: o = `input`,
            ...s
          },
          c,
        ) => {
          let { controlId: l } = (0, sd.useContext)(rd);
          return (
            (t = w(t, `form-check-input`)),
            (0, cd.jsx)(o, {
              ...s,
              ref: c,
              type: r,
              id: e || l,
              className: (0, ad.default)(
                n,
                t,
                i && `is-valid`,
                a && `is-invalid`,
              ),
            })
          );
        },
      )),
      (ld.displayName = `FormCheckInput`));
  }))();
}
var dd, fd, pd, md, hd;
function gd() {
  return (gd = e(() => {
    ((dd = t(o())),
      (fd = t(a())),
      (pd = a()),
      id(),
      N(),
      (md = r()),
      (hd = fd.forwardRef(
        ({ bsPrefix: e, className: t, htmlFor: n, ...r }, i) => {
          let { controlId: a } = (0, pd.useContext)(rd);
          return (
            (e = w(e, `form-check-label`)),
            (0, md.jsx)(`label`, {
              ...r,
              ref: i,
              htmlFor: n || a,
              className: (0, dd.default)(t, e),
            })
          );
        },
      )),
      (hd.displayName = `FormCheckLabel`));
  }))();
}
var _d, vd, yd, bd, xd, Sd;
function Cd() {
  return (Cd = e(() => {
    ((_d = t(o())),
      (vd = t(a())),
      (yd = a()),
      td(),
      ud(),
      gd(),
      id(),
      N(),
      ua(),
      (bd = r()),
      (xd = vd.forwardRef(
        (
          {
            id: e,
            bsPrefix: t,
            bsSwitchPrefix: n,
            inline: r = !1,
            reverse: i = !1,
            disabled: a = !1,
            isValid: o = !1,
            isInvalid: s = !1,
            feedbackTooltip: c = !1,
            feedback: l,
            feedbackType: u,
            className: d,
            style: f,
            title: p = ``,
            type: m = `checkbox`,
            label: h,
            children: g,
            as: _ = `input`,
            ...v
          },
          y,
        ) => {
          ((t = w(t, `form-check`)), (n = w(n, `form-switch`)));
          let { controlId: b } = (0, yd.useContext)(rd),
            x = (0, yd.useMemo)(() => ({ controlId: e || b }), [b, e]),
            S = (!g && h != null && h !== !1) || ca(g, hd),
            C = (0, bd.jsx)(ld, {
              ...v,
              type: m === `switch` ? `checkbox` : m,
              ref: y,
              isValid: o,
              isInvalid: s,
              disabled: a,
              as: _,
            });
          return (0, bd.jsx)(rd.Provider, {
            value: x,
            children: (0, bd.jsx)(`div`, {
              style: f,
              className: (0, _d.default)(
                d,
                S && t,
                r && `${t}-inline`,
                i && `${t}-reverse`,
                m === `switch` && n,
              ),
              children:
                g ||
                (0, bd.jsxs)(bd.Fragment, {
                  children: [
                    C,
                    S && (0, bd.jsx)(hd, { title: p, children: h }),
                    l && (0, bd.jsx)(ed, { type: u, tooltip: c, children: l }),
                  ],
                }),
            }),
          });
        },
      )),
      (xd.displayName = `FormCheck`),
      (Sd = Object.assign(xd, { Input: ld, Label: hd })));
  }))();
}
var wd, Td, Ed, Dd, Od, kd;
function Ad() {
  return (Ad = e(() => {
    ((wd = t(o())),
      (Td = t(a())),
      (Ed = a()),
      Mc(),
      td(),
      id(),
      N(),
      (Dd = r()),
      (Od = Td.forwardRef(
        (
          {
            bsPrefix: e,
            type: t,
            size: n,
            htmlSize: r,
            id: i,
            className: a,
            isValid: o = !1,
            isInvalid: s = !1,
            plaintext: c,
            readOnly: l,
            as: u = `input`,
            ...d
          },
          f,
        ) => {
          let { controlId: p } = (0, Ed.useContext)(rd);
          return (
            (e = w(e, `form-control`)),
            (0, Dd.jsx)(u, {
              ...d,
              type: t,
              size: r,
              ref: f,
              readOnly: l,
              id: i || p,
              className: (0, wd.default)(
                a,
                c ? `${e}-plaintext` : e,
                n && `${e}-${n}`,
                t === `color` && `${e}-color`,
                o && `is-valid`,
                s && `is-invalid`,
              ),
            })
          );
        },
      )),
      (Od.displayName = `FormControl`),
      (kd = Object.assign(Od, { Feedback: ed })));
  }))();
}
var jd, Md, Nd, Pd;
function Fd() {
  return (Fd = e(() => {
    ((jd = t(a())),
      (Md = t(o())),
      N(),
      (Nd = r()),
      (Pd = jd.forwardRef(
        ({ className: e, bsPrefix: t, as: n = `div`, ...r }, i) => (
          (t = w(t, `form-floating`)),
          (0, Nd.jsx)(n, { ref: i, className: (0, Md.default)(e, t), ...r })
        ),
      )),
      (Pd.displayName = `FormFloating`));
  }))();
}
var Id, Ld, Rd, zd;
function Bd() {
  return (Bd = e(() => {
    ((Id = t(a())),
      (Ld = a()),
      id(),
      (Rd = r()),
      (zd = Id.forwardRef(({ controlId: e, as: t = `div`, ...n }, r) => {
        let i = (0, Ld.useMemo)(() => ({ controlId: e }), [e]);
        return (0, Rd.jsx)(rd.Provider, {
          value: i,
          children: (0, Rd.jsx)(t, { ...n, ref: r }),
        });
      })),
      (zd.displayName = `FormGroup`));
  }))();
}
var Vd, Hd, Ud, Wd, Gd;
function Kd() {
  return (Kd = e(() => {
    ((Vd = t(o())),
      (Hd = t(a())),
      (Ud = a()),
      Mc(),
      ga(),
      id(),
      N(),
      (Wd = r()),
      (Gd = Hd.forwardRef(
        (
          {
            as: e = `label`,
            bsPrefix: t,
            column: n = !1,
            visuallyHidden: r = !1,
            className: i,
            htmlFor: a,
            ...o
          },
          s,
        ) => {
          let { controlId: c } = (0, Ud.useContext)(rd);
          t = w(t, `form-label`);
          let l = `col-form-label`;
          typeof n == `string` && (l = `${l} ${l}-${n}`);
          let u = (0, Vd.default)(i, t, r && `visually-hidden`, n && l);
          return (
            (a ||= c),
            n
              ? (0, Wd.jsx)(ha, {
                  ref: s,
                  as: `label`,
                  className: u,
                  htmlFor: a,
                  ...o,
                })
              : (0, Wd.jsx)(e, { ref: s, className: u, htmlFor: a, ...o })
          );
        },
      )),
      (Gd.displayName = `FormLabel`));
  }))();
}
var qd, Jd, Yd, Xd, Zd;
function Qd() {
  return (Qd = e(() => {
    ((qd = t(o())),
      (Jd = t(a())),
      (Yd = a()),
      N(),
      id(),
      (Xd = r()),
      (Zd = Jd.forwardRef(({ bsPrefix: e, className: t, id: n, ...r }, i) => {
        let { controlId: a } = (0, Yd.useContext)(rd);
        return (
          (e = w(e, `form-range`)),
          (0, Xd.jsx)(`input`, {
            ...r,
            type: `range`,
            ref: i,
            className: (0, qd.default)(t, e),
            id: n || a,
          })
        );
      })),
      (Zd.displayName = `FormRange`));
  }))();
}
var $d, ef, tf, nf, rf;
function af() {
  return (af = e(() => {
    (($d = t(o())),
      (ef = t(a())),
      (tf = a()),
      N(),
      id(),
      (nf = r()),
      (rf = ef.forwardRef(
        (
          {
            bsPrefix: e,
            size: t,
            htmlSize: n,
            className: r,
            isValid: i = !1,
            isInvalid: a = !1,
            id: o,
            ...s
          },
          c,
        ) => {
          let { controlId: l } = (0, tf.useContext)(rd);
          return (
            (e = w(e, `form-select`)),
            (0, nf.jsx)(`select`, {
              ...s,
              size: n,
              ref: c,
              className: (0, $d.default)(
                r,
                e,
                t && `${e}-${t}`,
                i && `is-valid`,
                a && `is-invalid`,
              ),
              id: o || l,
            })
          );
        },
      )),
      (rf.displayName = `FormSelect`));
  }))();
}
var of, sf, cf, lf;
function uf() {
  return (uf = e(() => {
    ((of = t(o())),
      (sf = t(a())),
      N(),
      (cf = r()),
      (lf = sf.forwardRef(
        ({ bsPrefix: e, className: t, as: n = `small`, muted: r, ...i }, a) => (
          (e = w(e, `form-text`)),
          (0, cf.jsx)(n, {
            ...i,
            ref: a,
            className: (0, of.default)(t, e, r && `text-muted`),
          })
        ),
      )),
      (lf.displayName = `FormText`));
  }))();
}
var df, ff, pf, mf;
function hf() {
  return (hf = e(() => {
    ((df = t(a())),
      Cd(),
      (ff = r()),
      (pf = df.forwardRef((e, t) =>
        (0, ff.jsx)(Sd, { ...e, ref: t, type: `switch` }),
      )),
      (pf.displayName = `Switch`),
      (mf = Object.assign(pf, { Input: Sd.Input, Label: Sd.Label })));
  }))();
}
var gf, _f, vf, yf;
function bf() {
  return (bf = e(() => {
    ((gf = t(o())),
      (_f = t(a())),
      Bd(),
      N(),
      (vf = r()),
      (yf = _f.forwardRef(
        (
          {
            bsPrefix: e,
            className: t,
            children: n,
            controlId: r,
            label: i,
            ...a
          },
          o,
        ) => (
          (e = w(e, `form-floating`)),
          (0, vf.jsxs)(zd, {
            ref: o,
            className: (0, gf.default)(t, e),
            controlId: r,
            ...a,
            children: [n, (0, vf.jsx)(`label`, { htmlFor: r, children: i })],
          })
        ),
      )),
      (yf.displayName = `FloatingLabel`));
  }))();
}
var xf, Sf, Cf, wf, Tf, Ef, Df;
function Of() {
  return (Of = e(() => {
    ((xf = t(o())),
      (Sf = t(fe())),
      (Cf = t(a())),
      Cd(),
      Ad(),
      Fd(),
      Bd(),
      Kd(),
      Qd(),
      af(),
      uf(),
      hf(),
      bf(),
      (wf = r()),
      (Tf = {
        _ref: Sf.default.any,
        validated: Sf.default.bool,
        as: Sf.default.elementType,
      }),
      (Ef = Cf.forwardRef(
        ({ className: e, validated: t, as: n = `form`, ...r }, i) =>
          (0, wf.jsx)(n, {
            ...r,
            ref: i,
            className: (0, xf.default)(e, t && `was-validated`),
          }),
      )),
      (Ef.displayName = `Form`),
      (Ef.propTypes = Tf),
      (Df = Object.assign(Ef, {
        Group: zd,
        Control: kd,
        Floating: Pd,
        Check: Sd,
        Switch: mf,
        Label: Gd,
        Text: lf,
        Range: Zd,
        Select: rf,
        FloatingLabel: yf,
      })));
  }))();
}
var kf, Af, jf, Mf;
function Nf() {
  return (Nf = e(() => {
    ((kf = t(a())),
      (Af = t(o())),
      N(),
      (jf = r()),
      (Mf = kf.forwardRef(
        ({ className: e, bsPrefix: t, as: n = `span`, ...r }, i) => (
          (t = w(t, `input-group-text`)),
          (0, jf.jsx)(n, { ref: i, className: (0, Af.default)(e, t), ...r })
        ),
      )),
      (Mf.displayName = `InputGroupText`));
  }))();
}
var Pf, Ff, If, Lf, Rf, zf, Bf, Vf;
function Hf() {
  return (Hf = e(() => {
    ((Pf = t(o())),
      (Ff = t(a())),
      (If = a()),
      N(),
      ud(),
      Cu(),
      Nf(),
      (Lf = r()),
      (Rf = (e) =>
        (0, Lf.jsx)(Mf, {
          children: (0, Lf.jsx)(ld, { type: `checkbox`, ...e }),
        })),
      (zf = (e) =>
        (0, Lf.jsx)(Mf, {
          children: (0, Lf.jsx)(ld, { type: `radio`, ...e }),
        })),
      (Bf = Ff.forwardRef(
        (
          {
            bsPrefix: e,
            size: t,
            hasValidation: n,
            className: r,
            as: i = `div`,
            ...a
          },
          o,
        ) => {
          e = w(e, `input-group`);
          let s = (0, If.useMemo)(() => ({}), []);
          return (0, Lf.jsx)(Su.Provider, {
            value: s,
            children: (0, Lf.jsx)(i, {
              ref: o,
              ...a,
              className: (0, Pf.default)(
                r,
                e,
                t && `${e}-${t}`,
                n && `has-validation`,
              ),
            }),
          });
        },
      )),
      (Bf.displayName = `InputGroup`),
      (Vf = Object.assign(Bf, { Text: Mf, Radio: zf, Checkbox: Rf })));
  }))();
}
function Uf(e, t) {
  let n = Kf(e),
    r = Kf(t);
  return (e) => {
    (n && n(e), r && r(e));
  };
}
function Wf(e, t) {
  return (0, Gf.useMemo)(() => Uf(e, t), [e, t]);
}
var Gf, Kf;
function qf() {
  return (qf = e(() => {
    ((Gf = a()),
      (Kf = (e) =>
        !e || typeof e == `function`
          ? e
          : (t) => {
              e.current = t;
            }));
  }))();
}
var Jf, Yf;
function Xf() {
  return (Xf = e(() => {
    ((Jf = t(a())), (Yf = Jf.createContext(null)));
  }))();
}
function Zf(e, t) {
  if (e == null) return {};
  var n = {};
  for (var r in e)
    if ({}.hasOwnProperty.call(e, r)) {
      if (t.indexOf(r) >= 0) continue;
      n[r] = e[r];
    }
  return n;
}
function Qf({ key: e, onClick: t, active: n, id: r, role: i, disabled: a }) {
  let o = (0, ep.useContext)(Z),
    s = (0, ep.useContext)(wl),
    c = (0, ep.useContext)(Yf),
    l = n,
    u = { role: i };
  if (s) {
    !i && s.role === `tablist` && (u.role = `tab`);
    let t = s.getControllerId(e ?? null),
      a = s.getControlledId(e ?? null);
    ((u[El(`event-key`)] = e),
      (u.id = t || r),
      (l = n == null && e != null ? s.activeKey === e : n),
      (l ||
        (!(c != null && c.unmountOnExit) && !(c != null && c.mountOnEnter))) &&
        (u[`aria-controls`] = a));
  }
  return (
    u.role === `tab` &&
      ((u[`aria-selected`] = l),
      l || (u.tabIndex = -1),
      a && ((u.tabIndex = -1), (u[`aria-disabled`] = !0))),
    (u.onClick = U((n) => {
      a || (t?.(n), e != null && o && !n.isPropagationStopped() && o(e, n));
    })),
    [u, { isActive: l }]
  );
}
var $f, ep, tp, np, rp;
function ip() {
  return (ip = e(() => {
    (($f = t(a())),
      (ep = a()),
      W(),
      Tl(),
      Sl(),
      ur(),
      Al(),
      Xf(),
      (tp = r()),
      (np = [`as`, `active`, `eventKey`]),
      (rp = $f.forwardRef((e, t) => {
        let { as: n = lr, active: r, eventKey: i } = e,
          a = Zf(e, np),
          [o, s] = Qf(Object.assign({ key: xl(i, a.href), active: r }, a));
        return (
          (o[El(`active`)] = s.isActive),
          (0, tp.jsx)(n, Object.assign({}, a, o, { ref: t }))
        );
      })),
      (rp.displayName = `NavItem`));
  }))();
}
function ap(e, t) {
  if (e == null) return {};
  var n = {};
  for (var r in e)
    if ({}.hasOwnProperty.call(e, r)) {
      if (t.indexOf(r) >= 0) continue;
      n[r] = e[r];
    }
  return n;
}
var op, sp, cp, lp, up, dp, fp, pp;
function mp() {
  return (mp = e(() => {
    (wa(),
      (op = t(a())),
      (sp = a()),
      Aa(),
      qf(),
      Tl(),
      Sl(),
      Xf(),
      Al(),
      ip(),
      (cp = r()),
      (lp = [`as`, `onSelect`, `activeKey`, `role`, `onKeyDown`]),
      (up = () => {}),
      (dp = El(`event-key`)),
      (fp = op.forwardRef((e, t) => {
        let {
            as: n = `div`,
            onSelect: r,
            activeKey: i,
            role: a,
            onKeyDown: o,
          } = e,
          s = ap(e, lp),
          c = Oa(),
          l = (0, sp.useRef)(!1),
          u = (0, sp.useContext)(Z),
          d = (0, sp.useContext)(Yf),
          f,
          p;
        d &&
          ((a ||= `tablist`),
          (i = d.activeKey),
          (f = d.getControlledId),
          (p = d.getControllerId));
        let m = (0, sp.useRef)(null),
          h = (e) => {
            let t = m.current;
            if (!t) return null;
            let n = Sa(t, `[${dp}]:not([aria-disabled=true])`),
              r = t.querySelector(`[aria-selected=true]`);
            if (!r || r !== document.activeElement) return null;
            let i = n.indexOf(r);
            if (i === -1) return null;
            let a = i + e;
            return (
              a >= n.length && (a = 0), a < 0 && (a = n.length - 1), n[a]
            );
          },
          g = (e, t) => {
            e != null && (r?.(e, t), u?.(e, t));
          },
          _ = (e) => {
            if ((o?.(e), !d)) return;
            let t;
            switch (e.key) {
              case `ArrowLeft`:
              case `ArrowUp`:
                t = h(-1);
                break;
              case `ArrowRight`:
              case `ArrowDown`:
                t = h(1);
                break;
              default:
                return;
            }
            t &&
              (e.preventDefault(),
              g(t.dataset[Dl(`EventKey`)] || null, e),
              (l.current = !0),
              c());
          };
        (0, sp.useEffect)(() => {
          (m.current &&
            l.current &&
            m.current.querySelector(`[${dp}][aria-selected=true]`)?.focus(),
            (l.current = !1));
        });
        let v = Wf(t, m);
        return (0, cp.jsx)(Z.Provider, {
          value: g,
          children: (0, cp.jsx)(wl.Provider, {
            value: {
              role: a,
              activeKey: xl(i),
              getControlledId: f || up,
              getControllerId: p || up,
            },
            children: (0, cp.jsx)(
              n,
              Object.assign({}, s, { onKeyDown: _, ref: v, role: a }),
            ),
          }),
        });
      })),
      (fp.displayName = `Nav`),
      (pp = Object.assign(fp, { Item: rp })));
  }))();
}
function hp(e) {
  if (((!gp && gp !== 0) || e) && Ne) {
    var t = document.createElement(`div`);
    ((t.style.position = `absolute`),
      (t.style.top = `-9999px`),
      (t.style.width = `50px`),
      (t.style.height = `50px`),
      (t.style.overflow = `scroll`),
      document.body.appendChild(t),
      (gp = t.offsetWidth - t.clientWidth),
      document.body.removeChild(t));
  }
  return gp;
}
var gp;
function _p() {
  return (_p = e(() => {
    Pe();
  }))();
}
function vp() {
  return (0, yp.useState)(null);
}
var yp;
function bp() {
  return (bp = e(() => {
    yp = a();
  }))();
}
function xp(e) {
  e === void 0 && (e = te());
  try {
    var t = e.activeElement;
    return !t || !t.nodeName ? null : t;
  } catch {
    return e.body;
  }
}
function Sp() {
  return (Sp = e(() => {}))();
}
function Cp(e) {
  let t = (0, wp.useRef)(e);
  return ((t.current = e), t);
}
var wp;
function Tp() {
  return (Tp = e(() => {
    wp = a();
  }))();
}
function Ep(e) {
  let t = Cp(e);
  (0, Dp.useEffect)(() => () => t.current(), []);
}
var Dp;
function Op() {
  return (Op = e(() => {
    (Tp(), (Dp = a()));
  }))();
}
function kp(e = document) {
  let t = e.defaultView;
  return Math.abs(t.innerWidth - e.documentElement.clientWidth);
}
var Ap, jp;
function Mp() {
  return (Mp = e(() => {
    (B(),
      Al(),
      (Ap = El(`modal-open`)),
      (jp = class {
        constructor({
          ownerDocument: e,
          handleContainerOverflow: t = !0,
          isRTL: n = !1,
        } = {}) {
          ((this.handleContainerOverflow = t),
            (this.isRTL = n),
            (this.modals = []),
            (this.ownerDocument = e));
        }
        getScrollbarWidth() {
          return kp(this.ownerDocument);
        }
        getElement() {
          return (this.ownerDocument || document).body;
        }
        setModalAttributes(e) {}
        removeModalAttributes(e) {}
        setContainerStyle(e) {
          let t = { overflow: `hidden` },
            n = this.isRTL ? `paddingLeft` : `paddingRight`,
            r = this.getElement();
          ((e.style = { overflow: r.style.overflow, [n]: r.style[n] }),
            e.scrollBarWidth &&
              (t[n] = `${parseInt(z(r, n) || `0`, 10) + e.scrollBarWidth}px`),
            r.setAttribute(Ap, ``),
            z(r, t));
        }
        reset() {
          [...this.modals].forEach((e) => this.remove(e));
        }
        removeContainerStyle(e) {
          let t = this.getElement();
          (t.removeAttribute(Ap), Object.assign(t.style, e.style));
        }
        add(e) {
          let t = this.modals.indexOf(e);
          return (
            t !== -1 ||
              ((t = this.modals.length),
              this.modals.push(e),
              this.setModalAttributes(e),
              t !== 0) ||
              ((this.state = {
                scrollBarWidth: this.getScrollbarWidth(),
                style: {},
              }),
              this.handleContainerOverflow &&
                this.setContainerStyle(this.state)),
            t
          );
        }
        remove(e) {
          let t = this.modals.indexOf(e);
          t !== -1 &&
            (this.modals.splice(t, 1),
            !this.modals.length &&
              this.handleContainerOverflow &&
              this.removeContainerStyle(this.state),
            this.removeModalAttributes(e));
        }
        isTopModal(e) {
          return (
            !!this.modals.length && this.modals[this.modals.length - 1] === e
          );
        }
      }));
  }))();
}
function Np(e, t) {
  let n = zl(),
    [r, i] = (0, Pp.useState)(() => Fp(e, n?.document));
  if (!r) {
    let t = Fp(e);
    t && i(t);
  }
  return (
    (0, Pp.useEffect)(() => {
      t && r && t(r);
    }, [t, r]),
    (0, Pp.useEffect)(() => {
      let t = Fp(e);
      t !== r && i(t);
    }, [e, r]),
    r
  );
}
var Pp, Fp;
function Ip() {
  return (Ip = e(() => {
    (Pe(),
      (Pp = a()),
      Hl(),
      (Fp = (e, t) =>
        Ne
          ? e == null
            ? (t || te()).body
            : (typeof e == `function` && (e = e()),
              e && `current` in e && (e = e.current),
              e && (`nodeType` in e || e.getBoundingClientRect) ? e : null)
          : null));
  }))();
}
function Lp({
  children: e,
  in: t,
  onExited: n,
  mountOnEnter: r,
  unmountOnExit: i,
}) {
  let a = (0, Rp.useRef)(null),
    o = (0, Rp.useRef)(t),
    s = U(n);
  (0, Rp.useEffect)(() => {
    t ? (o.current = !0) : s(a.current);
  }, [t, s]);
  let c = Wf(a, je(e)),
    l = (0, Rp.cloneElement)(e, { ref: c });
  return t ? l : i || (!o.current && r) ? null : l;
}
var Rp;
function zp() {
  return (zp = e(() => {
    (W(), qf(), (Rp = a()), Me());
  }))();
}
function Bp(e, t) {
  if (e == null) return {};
  var n = {};
  for (var r in e)
    if ({}.hasOwnProperty.call(e, r)) {
      if (t.indexOf(r) >= 0) continue;
      n[r] = e[r];
    }
  return n;
}
function Vp(e) {
  let {
      onEnter: t,
      onEntering: n,
      onEntered: r,
      onExit: i,
      onExiting: a,
      onExited: o,
      addEndListener: s,
      children: c,
    } = e,
    l = Bp(e, Up),
    u = (0, Hp.useRef)(null),
    d = Wf(u, je(c)),
    f = (e) => (t) => {
      e && u.current && e(u.current, t);
    },
    p = (0, Hp.useCallback)(f(t), [t]),
    m = (0, Hp.useCallback)(f(n), [n]),
    h = (0, Hp.useCallback)(f(r), [r]),
    g = (0, Hp.useCallback)(f(i), [i]),
    _ = (0, Hp.useCallback)(f(a), [a]),
    v = (0, Hp.useCallback)(f(o), [o]),
    y = (0, Hp.useCallback)(f(s), [s]);
  return Object.assign(
    {},
    l,
    { nodeRef: u },
    t && { onEnter: p },
    n && { onEntering: m },
    r && { onEntered: h },
    i && { onExit: g },
    a && { onExiting: _ },
    o && { onExited: v },
    s && { addEndListener: y },
    {
      children:
        typeof c == `function`
          ? (e, t) => c(e, Object.assign({}, t, { ref: d }))
          : (0, Hp.cloneElement)(c, { ref: d }),
    },
  );
}
var Hp, Up;
function Wp() {
  return (Wp = e(() => {
    ((Hp = a()),
      qf(),
      Me(),
      (Up = [
        `onEnter`,
        `onEntering`,
        `onEntered`,
        `onExit`,
        `onExiting`,
        `onExited`,
        `addEndListener`,
        `children`,
      ]));
  }))();
}
function Gp(e, t) {
  if (e == null) return {};
  var n = {};
  for (var r in e)
    if ({}.hasOwnProperty.call(e, r)) {
      if (t.indexOf(r) >= 0) continue;
      n[r] = e[r];
    }
  return n;
}
var Kp, qp, Jp, Yp;
function Xp() {
  return (Xp = e(() => {
    ((Kp = t(a())),
      Wp(),
      (qp = r()),
      (Jp = [`component`]),
      (Yp = Kp.forwardRef((e, t) => {
        let { component: n } = e,
          r = Vp(Gp(e, Jp));
        return (0, qp.jsx)(n, Object.assign({ ref: t }, r));
      })));
  }))();
}
function Zp({ in: e, onTransition: t }) {
  let n = (0, em.useRef)(null),
    r = (0, em.useRef)(!0),
    i = U(t);
  return (
    $n(() => {
      if (!n.current) return;
      let t = !1;
      return (
        i({ in: e, element: n.current, initial: r.current, isStale: () => t }),
        () => {
          t = !0;
        }
      );
    }, [e, i]),
    $n(
      () => (
        (r.current = !1),
        () => {
          r.current = !0;
        }
      ),
      [],
    ),
    n
  );
}
function Qp({ children: e, in: t, onExited: n, onEntered: r, transition: i }) {
  let [a, o] = (0, em.useState)(!t);
  t && a && o(!1);
  let s = Wf(
    Zp({
      in: !!t,
      onTransition: (e) => {
        Promise.resolve(i(e)).then(
          () => {
            e.isStale() ||
              (e.in ? r?.(e.element, e.initial) : (o(!0), n?.(e.element)));
          },
          (t) => {
            throw (e.in || o(!0), t);
          },
        );
      },
    }),
    je(e),
  );
  return a && !t ? null : (0, em.cloneElement)(e, { ref: s });
}
function $p(e, t, n) {
  return e
    ? (0, tm.jsx)(Yp, Object.assign({}, n, { component: e }))
    : t
      ? (0, tm.jsx)(Qp, Object.assign({}, n, { transition: t }))
      : (0, tm.jsx)(Lp, Object.assign({}, n));
}
var em, tm;
function nm() {
  return (nm = e(() => {
    (qf(), W(), er(), (em = t(a())), zp(), Xp(), Me(), (tm = r()));
  }))();
}
function rm(e, t) {
  if (e == null) return {};
  var n = {};
  for (var r in e)
    if ({}.hasOwnProperty.call(e, r)) {
      if (t.indexOf(r) >= 0) continue;
      n[r] = e[r];
    }
  return n;
}
function im(e) {
  return ((um ||= new jp({ ownerDocument: e?.document })), um);
}
function am(e) {
  let t = zl(),
    n = e || im(t),
    r = (0, $.useRef)({ dialog: null, backdrop: null });
  return Object.assign(r.current, {
    add: () => n.add(r.current),
    remove: () => n.remove(r.current),
    isTopModal: () => n.isTopModal(r.current),
    setDialogRef: (0, $.useCallback)((e) => {
      r.current.dialog = e;
    }, []),
    setBackdropRef: (0, $.useCallback)((e) => {
      r.current.backdrop = e;
    }, []),
  });
}
var $, om, sm, cm, lm, um, dm, fm;
function pm() {
  return (pm = e(() => {
    (Sp(),
      Pe(),
      Ue(),
      ($ = a()),
      (om = t(a())),
      (sm = t(i())),
      Gn(),
      Op(),
      Jn(),
      W(),
      Mp(),
      Ip(),
      Hl(),
      nm(),
      Me(),
      (cm = r()),
      (lm =
        `show.role.className.style.children.backdrop.keyboard.onBackdropClick.onEscapeKeyDown.transition.runTransition.backdropTransition.runBackdropTransition.autoFocus.enforceFocus.restoreFocus.restoreFocusOptions.renderDialog.renderBackdrop.manager.container.onShow.onHide.onExit.onExited.onExiting.onEnter.onEntering.onEntered`.split(
          `.`,
        )),
      (dm = (0, $.forwardRef)((e, t) => {
        let {
            show: n = !1,
            role: r = `dialog`,
            className: i,
            style: a,
            children: o,
            backdrop: s = !0,
            keyboard: c = !0,
            onBackdropClick: l,
            onEscapeKeyDown: u,
            transition: d,
            runTransition: f,
            backdropTransition: p,
            runBackdropTransition: m,
            autoFocus: h = !0,
            enforceFocus: g = !0,
            restoreFocus: _ = !0,
            restoreFocusOptions: v,
            renderDialog: y,
            renderBackdrop: b = (e) => (0, cm.jsx)(`div`, Object.assign({}, e)),
            manager: x,
            container: S,
            onShow: C,
            onHide: w = () => {},
            onExit: T,
            onExited: E,
            onExiting: D,
            onEnter: O,
            onEntering: k,
            onEntered: ee,
          } = e,
          A = rm(e, lm),
          j = zl(),
          M = Np(S),
          N = am(x),
          te = Un(),
          ne = Kn(n),
          [P, re] = (0, $.useState)(!n),
          ie = (0, $.useRef)(null);
        ((0, $.useImperativeHandle)(t, () => N, [N]),
          Ne && !ne && n && (ie.current = xp(j?.document)),
          n && P && re(!1));
        let F = U(() => {
            if (
              (N.add(),
              (se.current = He(document, `keydown`, ae)),
              (oe.current = He(document, `focus`, () => setTimeout(L), !0)),
              C && C(),
              h)
            ) {
              let e = xp(N.dialog?.ownerDocument ?? j?.document);
              N.dialog &&
                e &&
                !jc(N.dialog, e) &&
                ((ie.current = e), N.dialog.focus());
            }
          }),
          I = U(() => {
            if (
              (N.remove(),
              se.current == null || se.current(),
              oe.current == null || oe.current(),
              _)
            ) {
              var e;
              ((e = ie.current) == null || e.focus == null || e.focus(v),
                (ie.current = null));
            }
          });
        ((0, $.useEffect)(() => {
          n && M && F();
        }, [n, M, F]),
          (0, $.useEffect)(() => {
            P && I();
          }, [P, I]),
          Ep(() => {
            I();
          }));
        let L = U(() => {
            if (!g || !te() || !N.isTopModal()) return;
            let e = xp(j?.document);
            N.dialog && e && !jc(N.dialog, e) && N.dialog.focus();
          }),
          R = U((e) => {
            e.target === e.currentTarget && (l?.(e), s === !0 && w());
          }),
          ae = U((e) => {
            c && ke(e) && N.isTopModal() && (u?.(e), e.defaultPrevented || w());
          }),
          oe = (0, $.useRef)(),
          se = (0, $.useRef)(),
          ce = (...e) => {
            (re(!0), E?.(...e));
          };
        if (!M) return null;
        let le = Object.assign(
            {
              role: r,
              ref: N.setDialogRef,
              'aria-modal': r === `dialog` || void 0,
            },
            A,
            { style: a, className: i, tabIndex: -1 },
          ),
          z = y
            ? y(le)
            : (0, cm.jsx)(
                `div`,
                Object.assign({}, le, {
                  children: om.cloneElement(o, { role: `document` }),
                }),
              );
        z = $p(d, f, {
          unmountOnExit: !0,
          mountOnEnter: !0,
          appear: !0,
          in: !!n,
          onExit: T,
          onExiting: D,
          onExited: ce,
          onEnter: O,
          onEntering: k,
          onEntered: ee,
          children: z,
        });
        let B = null;
        return (
          s &&
            ((B = b({ ref: N.setBackdropRef, onClick: R })),
            (B = $p(p, m, {
              in: !!n,
              appear: !0,
              mountOnEnter: !0,
              unmountOnExit: !0,
              children: B,
            }))),
          (0, cm.jsx)(cm.Fragment, {
            children: sm.createPortal(
              (0, cm.jsxs)(cm.Fragment, { children: [B, z] }),
              M,
            ),
          })
        );
      })),
      (dm.displayName = `Modal`),
      (fm = Object.assign(dm, { Manager: jp })));
  }))();
}
function mm(e, t) {
  return e.classList
    ? !!t && e.classList.contains(t)
    : (` ` + (e.className.baseVal || e.className) + ` `).indexOf(
        ` ` + t + ` `,
      ) !== -1;
}
function hm(e, t) {
  e.classList
    ? e.classList.add(t)
    : mm(e, t) ||
      (typeof e.className == `string`
        ? (e.className = e.className + ` ` + t)
        : e.setAttribute(
            `class`,
            ((e.className && e.className.baseVal) || ``) + ` ` + t,
          ));
}
function gm() {
  return (gm = e(() => {}))();
}
function _m(e, t) {
  return e
    .replace(RegExp(`(^|\\s)` + t + `(?:\\s|$)`, `g`), `$1`)
    .replace(/\s+/g, ` `)
    .replace(/^\s*|\s*$/g, ``);
}
function vm(e, t) {
  e.classList
    ? e.classList.remove(t)
    : typeof e.className == `string`
      ? (e.className = _m(e.className, t))
      : e.setAttribute(
          `class`,
          _m((e.className && e.className.baseVal) || ``, t),
        );
}
function ym() {
  return (ym = e(() => {}))();
}
function bm(e) {
  return ((Cm ||= new Sm(e)), Cm);
}
var xm, Sm, Cm;
function wm() {
  return (wm = e(() => {
    (gm(),
      B(),
      wa(),
      ym(),
      Mp(),
      (xm = {
        FIXED_CONTENT: `.fixed-top, .fixed-bottom, .is-fixed, .sticky-top`,
        STICKY_CONTENT: `.sticky-top`,
        NAVBAR_TOGGLER: `.navbar-toggler`,
      }),
      (Sm = class extends jp {
        adjustAndStore(e, t, n) {
          let r = t.style[e];
          ((t.dataset[e] = r), z(t, { [e]: `${parseFloat(z(t, e)) + n}px` }));
        }
        restore(e, t) {
          let n = t.dataset[e];
          n !== void 0 && (delete t.dataset[e], z(t, { [e]: n }));
        }
        setContainerStyle(e) {
          super.setContainerStyle(e);
          let t = this.getElement();
          if ((hm(t, `modal-open`), !e.scrollBarWidth)) return;
          let n = this.isRTL ? `paddingLeft` : `paddingRight`,
            r = this.isRTL ? `marginLeft` : `marginRight`;
          (Sa(t, xm.FIXED_CONTENT).forEach((t) =>
            this.adjustAndStore(n, t, e.scrollBarWidth),
          ),
            Sa(t, xm.STICKY_CONTENT).forEach((t) =>
              this.adjustAndStore(r, t, -e.scrollBarWidth),
            ),
            Sa(t, xm.NAVBAR_TOGGLER).forEach((t) =>
              this.adjustAndStore(r, t, e.scrollBarWidth),
            ));
        }
        removeContainerStyle(e) {
          super.removeContainerStyle(e);
          let t = this.getElement();
          vm(t, `modal-open`);
          let n = this.isRTL ? `paddingLeft` : `paddingRight`,
            r = this.isRTL ? `marginLeft` : `marginRight`;
          (Sa(t, xm.FIXED_CONTENT).forEach((e) => this.restore(n, e)),
            Sa(t, xm.STICKY_CONTENT).forEach((e) => this.restore(r, e)),
            Sa(t, xm.NAVBAR_TOGGLER).forEach((e) => this.restore(r, e)));
        }
      }));
  }))();
}
var Tm, Em, Dm, Om;
function km() {
  return (km = e(() => {
    ((Tm = t(a())),
      (Em = t(o())),
      N(),
      (Dm = r()),
      (Om = Tm.forwardRef(
        ({ className: e, bsPrefix: t, as: n = `div`, ...r }, i) => (
          (t = w(t, `modal-body`)),
          (0, Dm.jsx)(n, { ref: i, className: (0, Em.default)(e, t), ...r })
        ),
      )),
      (Om.displayName = `ModalBody`));
  }))();
}
var Am, jm;
function Mm() {
  return (Mm = e(() => {
    ((Am = t(a())), (jm = Am.createContext({ onHide() {} })));
  }))();
}
var Nm, Pm, Fm, Im;
function Lm() {
  return (Lm = e(() => {
    ((Nm = t(o())),
      (Pm = t(a())),
      N(),
      (Fm = r()),
      (Im = Pm.forwardRef(
        (
          {
            bsPrefix: e,
            className: t,
            contentClassName: n,
            centered: r,
            size: i,
            fullscreen: a,
            children: o,
            scrollable: s,
            ...c
          },
          l,
        ) => {
          e = w(e, `modal`);
          let u = `${e}-dialog`,
            d =
              typeof a == `string` ? `${e}-fullscreen-${a}` : `${e}-fullscreen`;
          return (0, Fm.jsx)(`div`, {
            ...c,
            ref: l,
            className: (0, Nm.default)(
              u,
              t,
              i && `${e}-${i}`,
              r && `${u}-centered`,
              s && `${u}-scrollable`,
              a && d,
            ),
            children: (0, Fm.jsx)(`div`, {
              className: (0, Nm.default)(`${e}-content`, n),
              children: o,
            }),
          });
        },
      )),
      (Im.displayName = `ModalDialog`));
  }))();
}
var Rm, zm, Bm, Vm;
function Hm() {
  return (Hm = e(() => {
    ((Rm = t(a())),
      (zm = t(o())),
      N(),
      (Bm = r()),
      (Vm = Rm.forwardRef(
        ({ className: e, bsPrefix: t, as: n = `div`, ...r }, i) => (
          (t = w(t, `modal-footer`)),
          (0, Bm.jsx)(n, { ref: i, className: (0, zm.default)(e, t), ...r })
        ),
      )),
      (Vm.displayName = `ModalFooter`));
  }))();
}
var Um, Wm, Gm, Km;
function qm() {
  return (qm = e(() => {
    ((Um = t(a())),
      (Wm = a()),
      gn(),
      Ir(),
      Mm(),
      (Gm = r()),
      (Km = Um.forwardRef(
        (
          {
            closeLabel: e = `Close`,
            closeVariant: t,
            closeButton: n = !1,
            onHide: r,
            children: i,
            ...a
          },
          o,
        ) => {
          let s = (0, Wm.useContext)(jm),
            c = mn(() => {
              (s?.onHide(), r?.());
            });
          return (0, Gm.jsxs)(`div`, {
            ref: o,
            ...a,
            children: [
              i,
              n && (0, Gm.jsx)(Fr, { 'aria-label': e, variant: t, onClick: c }),
            ],
          });
        },
      )),
      (Km.displayName = `AbstractModalHeader`));
  }))();
}
var Jm, Ym, Xm, Zm;
function Qm() {
  return (Qm = e(() => {
    ((Jm = t(o())),
      (Ym = t(a())),
      N(),
      qm(),
      (Xm = r()),
      (Zm = Ym.forwardRef(
        (
          {
            bsPrefix: e,
            className: t,
            closeLabel: n = `Close`,
            closeButton: r = !1,
            ...i
          },
          a,
        ) => (
          (e = w(e, `modal-header`)),
          (0, Xm.jsx)(Km, {
            ref: a,
            ...i,
            className: (0, Jm.default)(t, e),
            closeLabel: n,
            closeButton: r,
          })
        ),
      )),
      (Zm.displayName = `ModalHeader`));
  }))();
}
var $m, eh, th, nh, rh;
function ih() {
  return (ih = e(() => {
    (($m = t(a())),
      (eh = t(o())),
      xn(),
      N(),
      (th = r()),
      (nh = bn(`h4`)),
      (rh = $m.forwardRef(
        ({ className: e, bsPrefix: t, as: n = nh, ...r }, i) => (
          (t = w(t, `modal-title`)),
          (0, th.jsx)(n, { ref: i, className: (0, eh.default)(e, t), ...r })
        ),
      )),
      (rh.displayName = `ModalTitle`));
  }))();
}
function ah(e) {
  return (0, uh.jsx)(Or, { ...e, timeout: null });
}
function oh(e) {
  return (0, uh.jsx)(Or, { ...e, timeout: null });
}
var sh, ch, lh, uh, dh, fh;
function ph() {
  return (ph = e(() => {
    ((sh = t(o())),
      ze(),
      Pe(),
      Ve(),
      _p(),
      bp(),
      gn(),
      at(),
      sa(),
      Je(),
      (ch = t(a())),
      (lh = a()),
      pm(),
      wm(),
      kr(),
      km(),
      Mm(),
      Lm(),
      Hm(),
      Qm(),
      ih(),
      N(),
      (uh = r()),
      (dh = ch.forwardRef(
        (
          {
            bsPrefix: e,
            className: t,
            style: n,
            dialogClassName: r,
            contentClassName: i,
            children: a,
            dialogAs: o = Im,
            'data-bs-theme': s,
            'aria-labelledby': c,
            'aria-describedby': l,
            'aria-label': u,
            show: d = !1,
            animation: f = !0,
            backdrop: p = !0,
            keyboard: m = !0,
            onEscapeKeyDown: h,
            onShow: g,
            onHide: _,
            container: v,
            autoFocus: y = !0,
            enforceFocus: b = !0,
            restoreFocus: x = !0,
            restoreFocusOptions: S,
            onEntered: C,
            onExit: T,
            onExiting: E,
            onEnter: O,
            onEntering: k,
            onExited: ee,
            backdropClassName: A,
            manager: j,
            ...M
          },
          N,
        ) => {
          let [ne, P] = (0, lh.useState)({}),
            [re, ie] = (0, lh.useState)(!1),
            F = (0, lh.useRef)(!1),
            I = (0, lh.useRef)(!1),
            L = (0, lh.useRef)(null),
            [R, ae] = vp(),
            oe = nt(N, ae),
            se = mn(_),
            ce = D();
          e = w(e, `modal`);
          let le = (0, lh.useMemo)(() => ({ onHide: se }), [se]);
          function z() {
            return j || bm({ isRTL: ce });
          }
          function B(e) {
            if (!Ne) return;
            let t = z().getScrollbarWidth() > 0,
              n = e.scrollHeight > te(e).documentElement.clientHeight;
            P({
              paddingRight: t && !n ? hp() : void 0,
              paddingLeft: !t && n ? hp() : void 0,
            });
          }
          let ue = mn(() => {
            R && B(R.dialog);
          });
          aa(() => {
            (Be(window, `resize`, ue), L.current == null || L.current());
          });
          let de = () => {
              F.current = !0;
            },
            fe = (e) => {
              (F.current && R && e.target === R.dialog && (I.current = !0),
                (F.current = !1));
            },
            V = () => {
              (ie(!0),
                (L.current = qe(R.dialog, () => {
                  ie(!1);
                })));
            },
            pe = (e) => {
              e.target === e.currentTarget && V();
            },
            me = (e) => {
              p === `static`
                ? pe(e)
                : I.current || e.target !== e.currentTarget
                  ? (I.current = !1)
                  : _?.();
            },
            he = (e) => {
              m ? h?.(e) : (e.preventDefault(), p === `static` && V());
            },
            ge = (e, t) => {
              (e && B(e), O?.(e, t));
            },
            _e = (e) => {
              (L.current == null || L.current(), T?.(e));
            },
            ve = (e, t) => {
              (k?.(e, t), Fe(window, `resize`, ue));
            },
            ye = (e) => {
              (e && (e.style.display = ``), ee?.(e), Be(window, `resize`, ue));
            },
            be = (0, lh.useCallback)(
              (t) =>
                (0, uh.jsx)(`div`, {
                  ...t,
                  className: (0, sh.default)(`${e}-backdrop`, A, !f && `show`),
                }),
              [f, A, e],
            ),
            xe = { ...n, ...ne };
          return (
            (xe.display = `block`),
            (0, uh.jsx)(jm.Provider, {
              value: le,
              children: (0, uh.jsx)(fm, {
                show: d,
                ref: oe,
                backdrop: p,
                container: v,
                keyboard: !0,
                autoFocus: y,
                enforceFocus: b,
                restoreFocus: x,
                restoreFocusOptions: S,
                onEscapeKeyDown: he,
                onShow: g,
                onHide: _,
                onEnter: ge,
                onEntering: ve,
                onEntered: C,
                onExit: _e,
                onExiting: E,
                onExited: ye,
                manager: z(),
                transition: f ? ah : void 0,
                backdropTransition: f ? oh : void 0,
                renderBackdrop: be,
                renderDialog: (n) =>
                  (0, uh.jsx)(`div`, {
                    role: `dialog`,
                    ...n,
                    style: xe,
                    className: (0, sh.default)(
                      t,
                      e,
                      re && `${e}-static`,
                      !f && `show`,
                    ),
                    onClick: p ? me : void 0,
                    onMouseUp: fe,
                    'data-bs-theme': s,
                    'aria-label': u,
                    'aria-labelledby': c,
                    'aria-describedby': l,
                    children: (0, uh.jsx)(o, {
                      ...M,
                      onMouseDown: de,
                      className: r,
                      contentClassName: i,
                      children: a,
                    }),
                  }),
              }),
            })
          );
        },
      )),
      (dh.displayName = `Modal`),
      (fh = Object.assign(dh, {
        Body: Om,
        Header: Zm,
        Title: rh,
        Footer: Vm,
        Dialog: Im,
        TRANSITION_DURATION: 300,
        BACKDROP_TRANSITION_DURATION: 150,
      })));
  }))();
}
var mh, hh, gh, _h;
function vh() {
  return (vh = e(() => {
    ((mh = t(a())),
      (hh = t(o())),
      N(),
      (gh = r()),
      (_h = mh.forwardRef(
        ({ className: e, bsPrefix: t, as: n = `div`, ...r }, i) => (
          (t = w(t, `nav-item`)),
          (0, gh.jsx)(n, { ref: i, className: (0, hh.default)(e, t), ...r })
        ),
      )),
      (_h.displayName = `NavItem`));
  }))();
}
var yh, bh, xh, Sh;
function Ch() {
  return (Ch = e(() => {
    ((yh = t(o())),
      (bh = t(a())),
      _r(),
      ip(),
      Sl(),
      N(),
      (xh = r()),
      (Sh = bh.forwardRef(
        (
          {
            bsPrefix: e,
            className: t,
            as: n = gr,
            active: r,
            eventKey: i,
            disabled: a = !1,
            ...o
          },
          s,
        ) => {
          e = w(e, `nav-link`);
          let [c, l] = Qf({ key: xl(i, o.href), active: r, disabled: a, ...o });
          return (0, xh.jsx)(n, {
            ...o,
            ...c,
            ref: s,
            disabled: a,
            className: (0, yh.default)(
              t,
              e,
              a && `disabled`,
              l.isActive && `active`,
            ),
          });
        },
      )),
      (Sh.displayName = `NavLink`));
  }))();
}
var wh, Th, Eh, Dh, Oh, kh;
function Ah() {
  return (Ah = e(() => {
    ((wh = t(o())),
      (Th = t(a())),
      (Eh = a()),
      C(),
      mp(),
      N(),
      Eu(),
      di(),
      vh(),
      Ch(),
      (Dh = r()),
      (Oh = Th.forwardRef((e, t) => {
        let {
            as: n = `div`,
            bsPrefix: r,
            variant: i,
            fill: a = !1,
            justify: o = !1,
            navbar: s,
            navbarScroll: c,
            className: l,
            activeKey: u,
            ...d
          } = h(e, { activeKey: `onSelect` }),
          f = w(r, `nav`),
          p,
          m,
          g = !1,
          _ = (0, Eh.useContext)(Tu),
          v = (0, Eh.useContext)(ui);
        return (
          _
            ? ((p = _.bsPrefix), (g = s ?? !0))
            : v && ({ cardHeaderBsPrefix: m } = v),
          (0, Dh.jsx)(pp, {
            as: n,
            ref: t,
            activeKey: u,
            className: (0, wh.default)(l, {
              [f]: !g,
              [`${p}-nav`]: g,
              [`${p}-nav-scroll`]: g && c,
              [`${m}-${i}`]: !!m,
              [`${f}-${i}`]: !!i,
              [`${f}-fill`]: a,
              [`${f}-justified`]: o,
            }),
            ...d,
          })
        );
      })),
      (Oh.displayName = `Nav`),
      (kh = Object.assign(Oh, { Item: _h, Link: Sh })));
  }))();
}
var jh, Mh, Nh, Ph;
function Fh() {
  return (Fh = e(() => {
    ((jh = t(o())),
      (Mh = t(a())),
      N(),
      (Nh = r()),
      (Ph = Mh.forwardRef(({ bsPrefix: e, className: t, as: n, ...r }, i) => {
        e = w(e, `navbar-brand`);
        let a = n || (r.href ? `a` : `span`);
        return (0, Nh.jsx)(a, {
          ...r,
          ref: i,
          className: (0, jh.default)(t, e),
        });
      })),
      (Ph.displayName = `NavbarBrand`));
  }))();
}
var Ih, Lh, Rh, zh;
function Bh() {
  return (Bh = e(() => {
    ((Ih = t(a())),
      (Lh = a()),
      yt(),
      N(),
      Eu(),
      (Rh = r()),
      (zh = Ih.forwardRef(({ children: e, bsPrefix: t, ...n }, r) => {
        t = w(t, `navbar-collapse`);
        let i = (0, Lh.useContext)(Tu);
        return (0, Rh.jsx)(vt, {
          in: !!(i && i.expanded),
          ...n,
          children: (0, Rh.jsx)(`div`, { ref: r, className: t, children: e }),
        });
      })),
      (zh.displayName = `NavbarCollapse`));
  }))();
}
var Vh, Hh, Uh, Wh, Gh;
function Kh() {
  return (Kh = e(() => {
    ((Vh = t(o())),
      (Hh = t(a())),
      (Uh = a()),
      gn(),
      N(),
      Eu(),
      (Wh = r()),
      (Gh = Hh.forwardRef(
        (
          {
            bsPrefix: e,
            className: t,
            children: n,
            label: r = `Toggle navigation`,
            as: i = `button`,
            onClick: a,
            ...o
          },
          s,
        ) => {
          e = w(e, `navbar-toggler`);
          let { onToggle: c, expanded: l } = (0, Uh.useContext)(Tu) || {},
            u = mn((e) => {
              (a && a(e), c && c());
            });
          return (
            i === `button` && (o.type = `button`),
            (0, Wh.jsx)(i, {
              ...o,
              ref: s,
              onClick: u,
              'aria-label': r,
              className: (0, Vh.default)(t, e, !l && `collapsed`),
              children: n || (0, Wh.jsx)(`span`, { className: `${e}-icon` }),
            })
          );
        },
      )),
      (Gh.displayName = `NavbarToggle`));
  }))();
}
function qh(e, t = typeof window > `u` ? void 0 : window) {
  let n = Xh(e, t),
    [r, i] = (0, Jh.useState)(() => (n ? n.matches : !1));
  return (
    yu(() => {
      let n = Xh(e, t);
      if (!n) return i(!1);
      let r = Yh.get(t),
        a = () => {
          i(n.matches);
        };
      return (
        n.refCount++,
        n.addListener(a),
        a(),
        () => {
          (n.removeListener(a),
            n.refCount--,
            n.refCount <= 0 && r?.delete(n.media),
            (n = void 0));
        }
      );
    }, [e]),
    r
  );
}
var Jh, Yh, Xh;
function Zh() {
  return (Zh = e(() => {
    (bu(),
      (Jh = a()),
      (Yh = new WeakMap()),
      (Xh = (e, t) => {
        if (!e || !t) return;
        let n = Yh.get(t) || new Map();
        Yh.set(t, n);
        let r = n.get(e);
        return (
          r || ((r = t.matchMedia(e)), (r.refCount = 0), n.set(r.media, r)), r
        );
      }));
  }))();
}
function Qh(e) {
  let t = Object.keys(e);
  function n(e, t) {
    return e === t ? t : e ? `${e} and ${t}` : t;
  }
  function r(e) {
    return t[Math.min(t.indexOf(e) + 1, t.length - 1)];
  }
  function i(t) {
    let n = e[r(t)];
    return (
      (n = typeof n == `number` ? `${n - 0.2}px` : `calc(${n} - 0.2px)`),
      `(max-width: ${n})`
    );
  }
  function a(t) {
    let n = e[t];
    return (typeof n == `number` && (n = `${n}px`), `(min-width: ${n})`);
  }
  function o(e, t, r) {
    let o;
    return (
      typeof e == `object`
        ? ((o = e), (r = t), (t = !0))
        : ((t ||= !0), (o = { [e]: t })),
      qh(
        (0, $h.useMemo)(
          () =>
            Object.entries(o).reduce(
              (e, [t, r]) => (
                (r === `up` || r === !0) && (e = n(e, a(t))),
                (r === `down` || r === !0) && (e = n(e, i(t))),
                e
              ),
              ``,
            ),
          [JSON.stringify(o)],
        ),
        r,
      )
    );
  }
  return o;
}
var $h, eg;
function tg() {
  return (tg = e(() => {
    (Zh(),
      ($h = a()),
      (eg = Qh({ xs: 0, sm: 576, md: 768, lg: 992, xl: 1200, xxl: 1400 })));
  }))();
}
var ng, rg, ig, ag;
function og() {
  return (og = e(() => {
    ((ng = t(a())),
      (rg = t(o())),
      N(),
      (ig = r()),
      (ag = ng.forwardRef(
        ({ className: e, bsPrefix: t, as: n = `div`, ...r }, i) => (
          (t = w(t, `offcanvas-body`)),
          (0, ig.jsx)(n, { ref: i, className: (0, rg.default)(e, t), ...r })
        ),
      )),
      (ag.displayName = `OffcanvasBody`));
  }))();
}
var sg, cg, lg, ug, dg;
function fg() {
  return (fg = e(() => {
    ((sg = t(o())),
      (cg = t(a())),
      Oe(),
      Me(),
      Ze(),
      dt(),
      N(),
      (lg = r()),
      (ug = { [we]: `show`, [Te]: `show` }),
      (dg = cg.forwardRef(
        (
          {
            bsPrefix: e,
            className: t,
            children: n,
            in: r = !1,
            mountOnEnter: i = !1,
            unmountOnExit: a = !1,
            appear: o = !1,
            ...s
          },
          c,
        ) => (
          (e = w(e, `offcanvas`)),
          (0, lg.jsx)(ut, {
            ref: c,
            addEndListener: Xe,
            in: r,
            mountOnEnter: i,
            unmountOnExit: a,
            appear: o,
            ...s,
            childRef: je(n),
            children: (r, i) =>
              cg.cloneElement(n, {
                ...i,
                className: (0, sg.default)(
                  t,
                  n.props.className,
                  (r === `entering` || r === `exiting`) && `${e}-toggling`,
                  ug[r],
                ),
              }),
          })
        ),
      )),
      (dg.displayName = `OffcanvasToggling`));
  }))();
}
var pg, mg, hg, gg;
function _g() {
  return (_g = e(() => {
    ((pg = t(o())),
      (mg = t(a())),
      N(),
      qm(),
      (hg = r()),
      (gg = mg.forwardRef(
        (
          {
            bsPrefix: e,
            className: t,
            closeLabel: n = `Close`,
            closeButton: r = !1,
            ...i
          },
          a,
        ) => (
          (e = w(e, `offcanvas-header`)),
          (0, hg.jsx)(Km, {
            ref: a,
            ...i,
            className: (0, pg.default)(t, e),
            closeLabel: n,
            closeButton: r,
          })
        ),
      )),
      (gg.displayName = `OffcanvasHeader`));
  }))();
}
var vg, yg, bg, xg, Sg;
function Cg() {
  return (Cg = e(() => {
    ((vg = t(a())),
      (yg = t(o())),
      xn(),
      N(),
      (bg = r()),
      (xg = bn(`h5`)),
      (Sg = vg.forwardRef(
        ({ className: e, bsPrefix: t, as: n = xg, ...r }, i) => (
          (t = w(t, `offcanvas-title`)),
          (0, bg.jsx)(n, { ref: i, className: (0, yg.default)(e, t), ...r })
        ),
      )),
      (Sg.displayName = `OffcanvasTitle`));
  }))();
}
function wg(e) {
  return (0, kg.jsx)(dg, { ...e });
}
function Tg(e) {
  return (0, kg.jsx)(Or, { ...e });
}
var Eg, Dg, Og, kg, Ag, jg;
function Mg() {
  return (Mg = e(() => {
    ((Eg = t(o())),
      tg(),
      gn(),
      (Dg = t(a())),
      (Og = a()),
      pm(),
      kr(),
      og(),
      fg(),
      Mm(),
      _g(),
      Cg(),
      N(),
      wm(),
      (kg = r()),
      (Ag = Dg.forwardRef(
        (
          {
            bsPrefix: e,
            className: t,
            children: n,
            'aria-labelledby': r,
            placement: i = `start`,
            responsive: a,
            show: o = !1,
            backdrop: s = !0,
            keyboard: c = !0,
            scroll: l = !1,
            onEscapeKeyDown: u,
            onShow: d,
            onHide: f,
            container: p,
            autoFocus: m = !0,
            enforceFocus: h = !0,
            restoreFocus: g = !0,
            restoreFocusOptions: _,
            onEntered: v,
            onExit: y,
            onExiting: b,
            onEnter: x,
            onEntering: S,
            onExited: C,
            backdropClassName: T,
            manager: E,
            renderStaticNode: D = !1,
            ...O
          },
          k,
        ) => {
          let ee = (0, Og.useRef)();
          e = w(e, `offcanvas`);
          let [A, j] = (0, Og.useState)(!1),
            M = mn(f),
            N = eg(a || `xs`, `up`);
          (0, Og.useEffect)(() => {
            j(a ? o && !N : o);
          }, [o, a, N]);
          let te = (0, Og.useMemo)(() => ({ onHide: M }), [M]);
          function ne() {
            return (
              E ||
              (l
                ? ((ee.current ||= new Sm({ handleContainerOverflow: !1 })),
                  ee.current)
                : bm())
            );
          }
          let P = (e, ...t) => {
              (e && (e.style.visibility = `visible`), x?.(e, ...t));
            },
            re = (e, ...t) => {
              (e && (e.style.visibility = ``), C?.(...t));
            },
            ie = (0, Og.useCallback)(
              (t) =>
                (0, kg.jsx)(`div`, {
                  ...t,
                  className: (0, Eg.default)(`${e}-backdrop`, T),
                }),
              [T, e],
            ),
            F = (o) =>
              (0, kg.jsx)(`div`, {
                ...o,
                ...O,
                className: (0, Eg.default)(t, a ? `${e}-${a}` : e, `${e}-${i}`),
                'aria-labelledby': r,
                children: n,
              });
          return (0, kg.jsxs)(kg.Fragment, {
            children: [
              !A && (a || D) && F({}),
              (0, kg.jsx)(jm.Provider, {
                value: te,
                children: (0, kg.jsx)(fm, {
                  show: A,
                  ref: k,
                  backdrop: s,
                  container: p,
                  keyboard: c,
                  autoFocus: m,
                  enforceFocus: h && !l,
                  restoreFocus: g,
                  restoreFocusOptions: _,
                  onEscapeKeyDown: u,
                  onShow: d,
                  onHide: M,
                  onEnter: P,
                  onEntering: S,
                  onEntered: v,
                  onExit: y,
                  onExiting: b,
                  onExited: re,
                  manager: ne(),
                  transition: wg,
                  backdropTransition: Tg,
                  renderBackdrop: ie,
                  renderDialog: F,
                }),
              }),
            ],
          });
        },
      )),
      (Ag.displayName = `Offcanvas`),
      (jg = Object.assign(Ag, { Body: ag, Header: gg, Title: Sg })));
  }))();
}
var Ng, Pg, Fg, Ig;
function Lg() {
  return (Lg = e(() => {
    ((Ng = t(a())),
      (Pg = a()),
      gn(),
      Mg(),
      Eu(),
      (Fg = r()),
      (Ig = Ng.forwardRef(({ onHide: e, ...t }, n) => {
        let r = (0, Pg.useContext)(Tu),
          i = mn(() => {
            (r == null || r.onToggle == null || r.onToggle(), e?.());
          });
        return (0, Fg.jsx)(jg, {
          ref: n,
          show: !!(r != null && r.expanded),
          ...t,
          renderStaticNode: !0,
          onHide: i,
        });
      })),
      (Ig.displayName = `NavbarOffcanvas`));
  }))();
}
var Rg, zg, Bg, Vg;
function Hg() {
  return (Hg = e(() => {
    ((Rg = t(a())),
      (zg = t(o())),
      N(),
      (Bg = r()),
      (Vg = Rg.forwardRef(
        ({ className: e, bsPrefix: t, as: n = `span`, ...r }, i) => (
          (t = w(t, `navbar-text`)),
          (0, Bg.jsx)(n, { ref: i, className: (0, zg.default)(e, t), ...r })
        ),
      )),
      (Vg.displayName = `NavbarText`));
  }))();
}
var Ug, Wg, Gg, Kg, qg, Jg;
function Yg() {
  return (Yg = e(() => {
    ((Ug = t(o())),
      (Wg = t(a())),
      (Gg = a()),
      Sl(),
      C(),
      Fh(),
      Bh(),
      Kh(),
      Lg(),
      N(),
      Eu(),
      Hg(),
      (Kg = r()),
      (qg = Wg.forwardRef((e, t) => {
        let {
            bsPrefix: n,
            expand: r = !0,
            variant: i = `light`,
            bg: a,
            fixed: o,
            sticky: s,
            className: c,
            as: l = `nav`,
            expanded: u,
            onToggle: d,
            onSelect: f,
            collapseOnSelect: p = !1,
            ...m
          } = h(e, { expanded: `onToggle` }),
          g = w(n, `navbar`),
          _ = (0, Gg.useCallback)(
            (...e) => {
              (f?.(...e), p && u && d?.(!1));
            },
            [f, p, u, d],
          );
        m.role === void 0 && l !== `nav` && (m.role = `navigation`);
        let v = `${g}-expand`;
        typeof r == `string` && (v = `${v}-${r}`);
        let y = (0, Gg.useMemo)(
          () => ({
            onToggle: () => d?.(!u),
            bsPrefix: g,
            expanded: !!u,
            expand: r,
          }),
          [g, u, r, d],
        );
        return (0, Kg.jsx)(Tu.Provider, {
          value: y,
          children: (0, Kg.jsx)(Z.Provider, {
            value: _,
            children: (0, Kg.jsx)(l, {
              ref: t,
              ...m,
              className: (0, Ug.default)(
                c,
                g,
                r && v,
                i && `${g}-${i}`,
                a && `bg-${a}`,
                s && `sticky-${s}`,
                o && `fixed-${o}`,
              ),
            }),
          }),
        });
      })),
      (qg.displayName = `Navbar`),
      (Jg = Object.assign(qg, {
        Brand: Ph,
        Collapse: zh,
        Offcanvas: Ig,
        Text: Vg,
        Toggle: Gh,
      })));
  }))();
}
function Xg(e, t, n = e) {
  let r = Qg.forwardRef(({ children: e, ...r }, i) =>
    (0, $g.jsxs)(e_, {
      ...r,
      ref: i,
      children: [
        (0, $g.jsx)(`span`, { 'aria-hidden': `true`, children: e || t }),
        (0, $g.jsx)(`span`, { className: `visually-hidden`, children: n }),
      ],
    }),
  );
  return ((r.displayName = e), r);
}
var Zg, Qg, $g, e_, t_, n_, r_, i_, a_;
function o_() {
  return (o_ = e(() => {
    ((Zg = t(o())),
      (Qg = t(a())),
      _r(),
      ($g = r()),
      (e_ = Qg.forwardRef(
        (
          {
            active: e = !1,
            disabled: t = !1,
            className: n,
            style: r,
            activeLabel: i = `(current)`,
            children: a,
            linkStyle: o,
            linkClassName: s,
            as: c = gr,
            ...l
          },
          u,
        ) => {
          let d = e || t ? `span` : c;
          return (0, $g.jsx)(`li`, {
            ref: u,
            style: r,
            className: (0, Zg.default)(n, `page-item`, {
              active: e,
              disabled: t,
            }),
            children: (0, $g.jsxs)(d, {
              className: (0, Zg.default)(`page-link`, s),
              style: o,
              ...l,
              children: [
                a,
                e &&
                  i &&
                  (0, $g.jsx)(`span`, {
                    className: `visually-hidden`,
                    children: i,
                  }),
              ],
            }),
          });
        },
      )),
      (e_.displayName = `PageItem`),
      (t_ = Xg(`First`, `«`)),
      (n_ = Xg(`Prev`, `‹`, `Previous`)),
      (r_ = Xg(`Ellipsis`, `…`, `More`)),
      (i_ = Xg(`Next`, `›`)),
      (a_ = Xg(`Last`, `»`)));
  }))();
}
var s_, c_, l_, u_, d_;
function f_() {
  return (f_ = e(() => {
    ((s_ = t(o())),
      (c_ = t(a())),
      N(),
      o_(),
      (l_ = r()),
      (u_ = c_.forwardRef(({ bsPrefix: e, className: t, size: n, ...r }, i) => {
        let a = w(e, `pagination`);
        return (0, l_.jsx)(`ul`, {
          ref: i,
          ...r,
          className: (0, s_.default)(t, a, n && `${a}-${n}`),
        });
      })),
      (u_.displayName = `Pagination`),
      (d_ = Object.assign(u_, {
        First: t_,
        Prev: n_,
        Ellipsis: r_,
        Item: e_,
        Next: i_,
        Last: a_,
      })));
  }))();
}
var p_, m_, h_, g_;
function __() {
  return (__ = e(() => {
    ((p_ = t(o())),
      (m_ = t(a())),
      N(),
      (h_ = r()),
      (g_ = m_.forwardRef(
        ({ bsPrefix: e, className: t, as: n = `div`, ...r }, i) => {
          let a = w(e, `row`),
            o = T(),
            s = E(),
            c = `${a}-cols`,
            l = [];
          return (
            o.forEach((e) => {
              let t = r[e];
              delete r[e];
              let n;
              typeof t == `object` && t ? ({ cols: n } = t) : (n = t);
              let i = e === s ? `` : `-${e}`;
              n != null && l.push(`${c}${i}-${n}`);
            }),
            (0, h_.jsx)(n, {
              ref: i,
              ...r,
              className: (0, p_.default)(t, a, ...l),
            })
          );
        },
      )),
      (g_.displayName = `Row`));
  }))();
}
var v_, y_, b_, x_;
function S_() {
  return (S_ = e(() => {
    ((v_ = t(o())),
      (y_ = t(a())),
      N(),
      (b_ = r()),
      (x_ = y_.forwardRef(
        (
          {
            bsPrefix: e,
            variant: t,
            animation: n = `border`,
            size: r,
            as: i = `div`,
            className: a,
            ...o
          },
          s,
        ) => {
          e = w(e, `spinner`);
          let c = `${e}-${n}`;
          return (0, b_.jsx)(i, {
            ref: s,
            ...o,
            className: (0, v_.default)(
              a,
              c,
              r && `${c}-${r}`,
              t && `text-${t}`,
            ),
          });
        },
      )),
      (x_.displayName = `Spinner`));
  }))();
}
function C_(e, t) {
  if (e == null) return {};
  var n = {};
  for (var r in e)
    if ({}.hasOwnProperty.call(e, r)) {
      if (t.indexOf(r) >= 0) continue;
      n[r] = e[r];
    }
  return n;
}
function w_(e) {
  let {
      active: t,
      eventKey: n,
      mountOnEnter: r,
      transition: i,
      unmountOnExit: a,
      role: o = `tabpanel`,
      onEnter: s,
      onEntering: c,
      onEntered: l,
      onExit: u,
      onExiting: d,
      onExited: f,
    } = e,
    p = C_(e, O_),
    m = (0, E_.useContext)(Yf);
  if (!m)
    return [
      Object.assign({}, p, { role: o }),
      {
        eventKey: n,
        isActive: t,
        mountOnEnter: r,
        transition: i,
        unmountOnExit: a,
        onEnter: s,
        onEntering: c,
        onEntered: l,
        onExit: u,
        onExiting: d,
        onExited: f,
      },
    ];
  let { activeKey: h, getControlledId: g, getControllerId: _ } = m,
    v = C_(m, k_),
    y = xl(n);
  return [
    Object.assign({}, p, { role: o, id: g(n), 'aria-labelledby': _(n) }),
    {
      eventKey: n,
      isActive: t == null && y != null ? xl(h) === y : t,
      transition: i || v.transition,
      mountOnEnter: r ?? v.mountOnEnter,
      unmountOnExit: a ?? v.unmountOnExit,
      onEnter: s,
      onEntering: c,
      onEntered: l,
      onExit: u,
      onExiting: d,
      onExited: f,
    },
  ];
}
var T_, E_, D_, O_, k_, A_, j_;
function M_() {
  return (M_ = e(() => {
    ((T_ = t(a())),
      (E_ = a()),
      Xf(),
      Sl(),
      zp(),
      (D_ = r()),
      (O_ = [
        `active`,
        `eventKey`,
        `mountOnEnter`,
        `transition`,
        `unmountOnExit`,
        `role`,
        `onEnter`,
        `onEntering`,
        `onEntered`,
        `onExit`,
        `onExiting`,
        `onExited`,
      ]),
      (k_ = [`activeKey`, `getControlledId`, `getControllerId`]),
      (A_ = [`as`]),
      (j_ = T_.forwardRef((e, t) => {
        let { as: n = `div` } = e,
          [
            r,
            {
              isActive: i,
              onEnter: a,
              onEntering: o,
              onEntered: s,
              onExit: c,
              onExiting: l,
              onExited: u,
              mountOnEnter: d,
              unmountOnExit: f,
              transition: p = Lp,
            },
          ] = w_(C_(e, A_));
        return (0, D_.jsx)(Yf.Provider, {
          value: null,
          children: (0, D_.jsx)(Z.Provider, {
            value: null,
            children: (0, D_.jsx)(p, {
              in: i,
              onEnter: a,
              onEntering: o,
              onEntered: s,
              onExit: c,
              onExiting: l,
              onExited: u,
              mountOnEnter: d,
              unmountOnExit: f,
              children: (0, D_.jsx)(
                n,
                Object.assign({}, r, { ref: t, hidden: !i, 'aria-hidden': !i }),
              ),
            }),
          }),
        });
      })),
      (j_.displayName = `TabPanel`));
  }))();
}
var N_, P_, F_;
function I_() {
  return (I_ = e(() => {
    (a(),
      (N_ = a()),
      Da(),
      fl(),
      Xf(),
      Sl(),
      M_(),
      (P_ = r()),
      (F_ = (e) => {
        let {
            id: t,
            generateChildId: n,
            onSelect: r,
            activeKey: i,
            defaultActiveKey: a,
            transition: o,
            mountOnEnter: s,
            unmountOnExit: c,
            children: l,
          } = e,
          [u, d] = Ta(i, a, r),
          f = dl(t),
          p = (0, N_.useMemo)(
            () => n || ((e, t) => (f ? `${f}-${t}-${e}` : null)),
            [f, n],
          ),
          m = (0, N_.useMemo)(
            () => ({
              onSelect: d,
              activeKey: u,
              transition: o,
              mountOnEnter: s || !1,
              unmountOnExit: c || !1,
              getControlledId: (e) => p(e, `tabpane`),
              getControllerId: (e) => p(e, `tab`),
            }),
            [d, u, o, s, c, p],
          );
        return (0, P_.jsx)(Yf.Provider, {
          value: m,
          children: (0, P_.jsx)(Z.Provider, { value: d || null, children: l }),
        });
      }),
      (F_.Panel = j_));
  }))();
}
function L_(e) {
  return typeof e == `boolean` ? (e ? Or : Lp) : e;
}
function R_() {
  return (R_ = e(() => {
    (zp(), kr());
  }))();
}
var z_, B_;
function V_() {
  return (V_ = e(() => {
    (I_(),
      R_(),
      (z_ = r()),
      (B_ = ({ transition: e, ...t }) =>
        (0, z_.jsx)(F_, { ...t, transition: L_(e) })),
      (B_.displayName = `TabContainer`));
  }))();
}
var H_, U_, W_, G_;
function K_() {
  return (K_ = e(() => {
    ((H_ = t(a())),
      (U_ = t(o())),
      N(),
      (W_ = r()),
      (G_ = H_.forwardRef(
        ({ className: e, bsPrefix: t, as: n = `div`, ...r }, i) => (
          (t = w(t, `tab-content`)),
          (0, W_.jsx)(n, { ref: i, className: (0, U_.default)(e, t), ...r })
        ),
      )),
      (G_.displayName = `TabContent`));
  }))();
}
var q_, J_, Y_, X_;
function Z_() {
  return (Z_ = e(() => {
    ((q_ = t(o())),
      (J_ = t(a())),
      Sl(),
      Xf(),
      M_(),
      N(),
      kr(),
      R_(),
      (Y_ = r()),
      (X_ = J_.forwardRef(({ bsPrefix: e, transition: t, ...n }, r) => {
        let [
            { className: i, as: a = `div`, ...o },
            {
              isActive: s,
              onEnter: c,
              onEntering: l,
              onEntered: u,
              onExit: d,
              onExiting: f,
              onExited: p,
              mountOnEnter: m,
              unmountOnExit: h,
              transition: g = Or,
            },
          ] = w_({ ...n, transition: L_(t) }),
          _ = w(e, `tab-pane`);
        return (0, Y_.jsx)(Yf.Provider, {
          value: null,
          children: (0, Y_.jsx)(Z.Provider, {
            value: null,
            children: (0, Y_.jsx)(g, {
              in: s,
              onEnter: c,
              onEntering: l,
              onEntered: u,
              onExit: d,
              onExiting: f,
              onExited: p,
              mountOnEnter: m,
              unmountOnExit: h,
              children: (0, Y_.jsx)(a, {
                ...o,
                ref: r,
                className: (0, q_.default)(i, _, s && `active`),
              }),
            }),
          }),
        });
      })),
      (X_.displayName = `TabPane`));
  }))();
}
var Q_, $_, e1, t1;
function n1() {
  return (n1 = e(() => {
    ((Q_ = t(fe())),
      V_(),
      K_(),
      Z_(),
      ($_ = {
        eventKey: Q_.default.oneOfType([Q_.default.string, Q_.default.number]),
        title: Q_.default.node.isRequired,
        disabled: Q_.default.bool,
        tabClassName: Q_.default.string,
        tabAttrs: Q_.default.object,
      }),
      (e1 = () => {
        throw Error(
          "ReactBootstrap: The `Tab` component is not meant to be rendered! It's an abstract component that is only valid as a direct Child of the `Tabs` Component. For custom tabs components use TabPane and TabsContainer directly",
        );
      }),
      (e1.propTypes = $_),
      (t1 = Object.assign(e1, { Container: B_, Content: G_, Pane: X_ })));
  }))();
}
var r1, i1, a1, o1;
function s1() {
  return (s1 = e(() => {
    ((r1 = t(o())),
      (i1 = t(a())),
      N(),
      (a1 = r()),
      (o1 = i1.forwardRef(
        (
          {
            bsPrefix: e,
            className: t,
            striped: n,
            bordered: r,
            borderless: i,
            hover: a,
            size: o,
            variant: s,
            responsive: c,
            ...l
          },
          u,
        ) => {
          let d = w(e, `table`),
            f = (0, r1.default)(
              t,
              d,
              s && `${d}-${s}`,
              o && `${d}-${o}`,
              n && `${d}-${typeof n == `string` ? `striped-${n}` : `striped`}`,
              r && `${d}-bordered`,
              i && `${d}-borderless`,
              a && `${d}-hover`,
            ),
            p = (0, a1.jsx)(`table`, { ...l, className: f, ref: u });
          if (c) {
            let e = `${d}-responsive`;
            return (
              typeof c == `string` && (e = `${e}-${c}`),
              (0, a1.jsx)(`div`, { className: e, children: p })
            );
          }
          return p;
        },
      )),
      (o1.displayName = `Table`));
  }))();
}
export {
  ea as A,
  ol as C,
  xa as D,
  ba as E,
  qr as F,
  Vr as I,
  Hr as L,
  Zr as M,
  Qr as N,
  ha as O,
  Kr as P,
  ln as R,
  Ju as S,
  fl as T,
  Vf as _,
  x_ as a,
  Of as b,
  __ as c,
  Jg as d,
  Yg as f,
  ph as g,
  fh as h,
  n1 as i,
  ta as j,
  ga as k,
  d_ as l,
  Ah as m,
  s1 as n,
  S_ as o,
  kh as p,
  t1 as r,
  g_ as s,
  o1 as t,
  f_ as u,
  Hf as v,
  dl as w,
  qu as x,
  Df as y,
  un as z,
};
