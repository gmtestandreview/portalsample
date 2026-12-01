'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { b as t, c as n, l as r, x as i } from './iframe-CffCyD2k.js';
import { n as a, t as o } from './orIfEmpty-h7FM9MxE.js';
var s;
function c() {
  return (c = e(() => {
    (o(), (s = (e, t) => a(e, t)));
  }))();
}
var l;
function u() {
  return (u = e(() => {
    (t(),
      n(),
      c(),
      (l = ({
        name: e,
        id: t,
        inlineHelp: n,
        supressFieldLevelMessages: a,
        disabled: o,
        rules: c,
      }) => {
        let {
            field: l,
            fieldState: u,
            formState: d,
          } = i({ name: e, ...r({ disabled: o, rules: c }) }),
          f = s(t, e),
          p = n ? `help-${f}` : void 0,
          m = `${f}-validation-msg`,
          h = !a && (u.isTouched || d.isSubmitted) ? u.error?.message : void 0,
          g = [p, h ? m : void 0].filter(Boolean).join(` `) || void 0;
        return {
          fieldName: l.name,
          fieldValue: l.value,
          fieldRef: l.ref,
          onFieldChange: l.onChange,
          onFieldBlur: l.onBlur,
          controlId: f,
          helpId: p,
          validationMessageId: m,
          errorMessage: h,
          describedBy: g,
        };
      }));
  }))();
}
export { l as n, u as t };
