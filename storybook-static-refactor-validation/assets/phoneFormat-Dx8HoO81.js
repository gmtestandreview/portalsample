'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
function t(e) {
  if (typeof e != `string`) return n;
  let t = e.replace(/\D/g, ``);
  return t.startsWith(`04`) || t.startsWith(`1800`) || t.startsWith(`1300`)
    ? i
    : t.startsWith(`13`) && t.length <= 6
      ? r
      : n;
}
var n, r, i;
function a() {
  return (a = e(() => {
    ((n = `## #### ####`), (r = `## ## ##`), (i = `#### ### ###`));
  }))();
}
export { a as n, t };
