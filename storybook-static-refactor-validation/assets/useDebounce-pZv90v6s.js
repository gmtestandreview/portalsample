'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { y as t } from './react-runtime-CRRwjgl8.js';
function n(e, t) {
  let [n, i] = (0, r.useState)(() => e);
  return (
    (0, r.useEffect)(() => {
      let n = setTimeout(() => {
        i(e);
      }, t);
      return () => {
        clearTimeout(n);
      };
    }, [e, t]),
    n
  );
}
var r;
function i() {
  return (i = e(() => {
    r = t();
  }))();
}
export { n, i as t };
