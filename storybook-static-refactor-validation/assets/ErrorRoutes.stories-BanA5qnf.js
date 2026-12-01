'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { a as t, n, r, s as i } from './iframe-CffCyD2k.js';
import { n as a, t as o } from './types-ByCYDKcu.js';
import { n as s, t as c } from './ErrorDisplay-D7w205fo.js';
var l, u, d, f, p, m, h, g, _, v;
function y() {
  return (y = e(() => {
    (n(),
      s(),
      a(),
      t(),
      (l = r.meta({
        title: `Routes/ErrorStates`,
        component: c,
        decorators: [i],
        parameters: {
          layout: `fullscreen`,
          portal: { initialEntries: [`/not-found`] },
        },
      })),
      (u = l.story({ args: { status: o.NotFound } })),
      (d = l.story({ args: { status: o.Forbidden } })),
      (f = l.story({ args: { status: o.Conflict } })),
      (p = l.story({ args: { status: o.Gone } })),
      (m = l.story({ args: { status: o.UnprocessableEntity } })),
      (h = l.story({ args: { status: o.PreconditionFailed } })),
      (g = l.story({ args: { status: o.ServiceUnavailable } })),
      (_ = l.story({ args: { status: o.InternalServerError } })),
      (v = [
        `NotFound`,
        `Forbidden`,
        `Conflict`,
        `NoLongerAvailable`,
        `Unprocessable`,
        `PreconditionFailed`,
        `ServiceUnavailable`,
        `ServerError`,
      ]),
      (u.input.parameters = {
        ...u.input.parameters,
        docs: {
          ...u.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  args: {
    status: HttpStatusCode.NotFound
  }
})`,
            ...u.input.parameters?.docs?.source,
          },
        },
      }),
      (d.input.parameters = {
        ...d.input.parameters,
        docs: {
          ...d.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  args: {
    status: HttpStatusCode.Forbidden
  }
})`,
            ...d.input.parameters?.docs?.source,
          },
        },
      }),
      (f.input.parameters = {
        ...f.input.parameters,
        docs: {
          ...f.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  args: {
    status: HttpStatusCode.Conflict
  }
})`,
            ...f.input.parameters?.docs?.source,
          },
        },
      }),
      (p.input.parameters = {
        ...p.input.parameters,
        docs: {
          ...p.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  args: {
    status: HttpStatusCode.Gone
  }
})`,
            ...p.input.parameters?.docs?.source,
          },
        },
      }),
      (m.input.parameters = {
        ...m.input.parameters,
        docs: {
          ...m.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  args: {
    status: HttpStatusCode.UnprocessableEntity
  }
})`,
            ...m.input.parameters?.docs?.source,
          },
        },
      }),
      (h.input.parameters = {
        ...h.input.parameters,
        docs: {
          ...h.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  args: {
    status: HttpStatusCode.PreconditionFailed
  }
})`,
            ...h.input.parameters?.docs?.source,
          },
        },
      }),
      (g.input.parameters = {
        ...g.input.parameters,
        docs: {
          ...g.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  args: {
    status: HttpStatusCode.ServiceUnavailable
  }
})`,
            ...g.input.parameters?.docs?.source,
          },
        },
      }),
      (_.input.parameters = {
        ..._.input.parameters,
        docs: {
          ..._.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  args: {
    status: HttpStatusCode.InternalServerError
  }
})`,
            ..._.input.parameters?.docs?.source,
          },
        },
      }));
  }))();
}
y();
export {
  f as Conflict,
  d as Forbidden,
  p as NoLongerAvailable,
  u as NotFound,
  h as PreconditionFailed,
  _ as ServerError,
  g as ServiceUnavailable,
  m as Unprocessable,
  v as __namedExportsOrder,
};
