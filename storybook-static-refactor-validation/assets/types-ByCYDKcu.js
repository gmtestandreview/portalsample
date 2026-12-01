'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
var t;
function n() {
  return (n = e(() => {
    t = (function (e) {
      return (
        (e[(e.Forbidden = 403)] = `Forbidden`),
        (e[(e.NotFound = 404)] = `NotFound`),
        (e[(e.Conflict = 409)] = `Conflict`),
        (e[(e.Gone = 410)] = `Gone`),
        (e[(e.PreconditionFailed = 412)] = `PreconditionFailed`),
        (e[(e.UnprocessableEntity = 422)] = `UnprocessableEntity`),
        (e[(e.InternalServerError = 500)] = `InternalServerError`),
        (e[(e.ServiceUnavailable = 503)] = `ServiceUnavailable`),
        e
      );
    })({});
  }))();
}
export { n, t };
