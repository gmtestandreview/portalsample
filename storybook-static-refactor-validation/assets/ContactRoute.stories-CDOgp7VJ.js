'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { a as t, n, r, s as i } from './iframe-CffCyD2k.js';
import { n as a, t as o } from './contactDetails-BkJeo7sb.js';
var s, c, l;
function u() {
  return (u = e(() => {
    (n(),
      a(),
      t(),
      (s = r.meta({
        title: `Routes/Contact/ContactDetailsStep`,
        component: o,
        decorators: [i],
        parameters: {
          layout: `padded`,
          portal: {
            rhf: {
              defaultValues: {
                contact: {
                  title: `Ms`,
                  firstName: `Taylor`,
                  lastName: `Nguyen`,
                  role: `Laboratory Manager`,
                  email: `taylor.nguyen@example.com`,
                  businessPhone: `02 1234 5678`,
                  mobilePhone: `0400 000 000`,
                },
              },
            },
          },
        },
      })),
      (c = s.story()),
      (l = [`Default`]),
      (c.input.parameters = {
        ...c.input.parameters,
        docs: {
          ...c.input.parameters?.docs,
          source: {
            originalSource: `meta.story()`,
            ...c.input.parameters?.docs?.source,
          },
        },
      }));
  }))();
}
u();
export { c as Default, l as __namedExportsOrder };
