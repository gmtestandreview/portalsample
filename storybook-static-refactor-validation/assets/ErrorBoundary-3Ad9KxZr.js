'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { g as t, y as n } from './react-runtime-CRRwjgl8.js';
import { n as r, t as i } from './types-ByCYDKcu.js';
import { a, i as o } from './AppInsightsService-CIyiQv3p.js';
import { n as s, t as c } from './ErrorDisplay-D7w205fo.js';
function l({ children: e, didCatch: t, error: n, resetErrorBoundary: r }) {
  let i = (0, d.useMemo)(
    () => ({ didCatch: t, error: n, resetErrorBoundary: r }),
    [t, n, r],
  );
  return (0, d.createElement)(f.Provider, { value: i }, e);
}
function u(e = [], t = []) {
  return e.length !== t.length || e.some((e, n) => !Object.is(e, t[n]));
}
var d, f, p, m;
function h() {
  return (h = e(() => {
    ((d = n()),
      (f = (0, d.createContext)(null)),
      (p = { didCatch: !1, error: null }),
      (m = class extends d.Component {
        constructor(e) {
          (super(e),
            (this.resetErrorBoundary = this.resetErrorBoundary.bind(this)),
            (this.state = p));
        }
        static getDerivedStateFromError(e) {
          return { didCatch: !0, error: e };
        }
        resetErrorBoundary(...e) {
          let { didCatch: t } = this.state;
          t &&
            (this.props.onReset?.({ args: e, reason: `imperative-api` }),
            this.setState(p));
        }
        componentDidCatch(e, t) {
          this.props.onError?.(e, t);
        }
        componentDidUpdate(e, t) {
          let { didCatch: n } = this.state,
            { resetKeys: r } = this.props;
          n &&
            t.didCatch &&
            u(e.resetKeys, r) &&
            (this.props.onReset?.({
              next: r,
              prev: e.resetKeys,
              reason: `keys`,
            }),
            this.setState(p));
        }
        render() {
          let {
              children: e,
              fallbackRender: t,
              FallbackComponent: n,
              fallback: r,
            } = this.props,
            { didCatch: i, error: a } = this.state,
            o = e;
          if (i) {
            let e = { error: a, resetErrorBoundary: this.resetErrorBoundary };
            if (typeof t == `function`) o = t(e);
            else if (n) o = (0, d.createElement)(n, e);
            else if (`fallback` in this.props) o = r;
            else throw a;
          }
          return (0, d.createElement)(
            l,
            {
              didCatch: i,
              error: a,
              resetErrorBoundary: this.resetErrorBoundary,
            },
            o,
          );
        }
      }));
  }))();
}
var g, _, v;
function y() {
  return (y = e(() => {
    (a(),
      h(),
      s(),
      r(),
      (g = t()),
      (_ = ({ error: e }) => {
        let t = e.status ?? i.InternalServerError;
        return (0, g.jsx)(c, { status: t });
      }),
      (v = ({ appInsights: e, children: t }) =>
        (0, g.jsx)(m, {
          FallbackComponent: _,
          onError: (t, n) => {
            let r = t instanceof Error ? t : Error(String(t));
            e?.getAppInsights().trackException({
              exception: r,
              severityLevel: o.Error,
              properties: { ...n },
            });
          },
          children: t,
        })));
    try {
      ((v.displayName = `ErrorBoundary`),
        (v.__docgenInfo = {
          description: `Catches rendering errors in child components and displays a fallback.`,
          displayName: `ErrorBoundary`,
          filePath: `C:/Users/gregm/offline-site-robots-off/portal.measurement.gov.au/source-map-capture/portal.measurement.gov.au/.worktrees/w4-account-contact/ClientApp/src/components/ErrorBoundary/index.tsx`,
          methods: [],
          props: {
            appInsights: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/ErrorBoundary/index.tsx`,
                  name: `ErrorBoundaryProps`,
                },
              ],
              description: ``,
              name: `appInsights`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/ErrorBoundary/index.tsx`,
                name: `ErrorBoundaryProps`,
              },
              required: !0,
              tags: {},
              type: { name: `ReactPlugin | null` },
            },
          },
          tags: {},
        }));
    } catch {}
  }))();
}
export { y as n, v as t };
