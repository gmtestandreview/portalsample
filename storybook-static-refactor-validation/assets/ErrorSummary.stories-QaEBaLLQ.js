'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { a as t, n, r, s as i } from './iframe-CffCyD2k.js';
import { n as a, t as o } from './ErrorSummary-BKMdoKSQ.js';
var s, c, l, u, d, f, p, m;
function h() {
  return (h = e(() => {
    (n(),
      t(),
      a(),
      ({ expect: s, within: c } = __STORYBOOK_MODULE_TEST__),
      (l = r.meta({
        title: `Components/Forms/ErrorSummary`,
        component: o,
        decorators: [i],
      })),
      (u = l.story({
        args: { serverErrors: { title: `Internal Server Error`, status: 500 } },
        play: async ({ canvasElement: e }) => {
          let t = c(e),
            n = t.getByTestId(`form-error-summary`);
          (await s(n).toBeInTheDocument(),
            await s(t.getByText(/server error/i)).toBeVisible());
        },
      })),
      (d = l.story({
        args: {
          serverErrors: {
            title: `One or more validation errors occurred.`,
            status: 400,
            errors: {
              'ContactDetails.FirstName': [`First name is required.`],
              'ContactDetails.Phone': [
                `Phone number is not in a valid format.`,
              ],
            },
          },
          prefixToRemove: `ContactDetails.`,
        },
        play: async ({ canvasElement: e }) => {
          let t = c(e),
            n = t.getByTestId(`form-error-summary`);
          (await s(n).toBeInTheDocument(),
            await s(t.getByText(/first name is required/i)).toBeVisible(),
            await s(
              t.getByText(/phone number is not in a valid format/i),
            ).toBeVisible());
        },
      })),
      (f = l.story({
        args: {
          serverErrors: { title: `Bad Request`, status: 400 },
          isWafViolation: !0,
        },
        play: async ({ canvasElement: e }) => {
          let t = c(e),
            n = t.getByTestId(`form-error-summary`);
          (await s(n).toBeInTheDocument(),
            await s(t.getByText(/an error has occurred/i)).toBeVisible(),
            await s(t.getByText(/invalid characters/i)).toBeVisible());
        },
      })),
      (p = l.story({
        args: { serverErrors: { title: `Conflict`, status: 409 } },
        play: async ({ canvasElement: e }) => {
          let t = c(e);
          (await s(t.getByTestId(`form-error-summary`)).toBeInTheDocument(),
            await s(
              t.getByText(/another person has already saved this page/i),
            ).toBeVisible());
        },
      })),
      (m = [
        `ServerError`,
        `ValidationErrors`,
        `WAFViolation`,
        `ConflictError`,
      ]),
      (u.input.parameters = {
        ...u.input.parameters,
        docs: {
          ...u.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  args: {
    serverErrors: {
      title: 'Internal Server Error',
      status: 500
    }
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const alert = canvas.getByTestId('form-error-summary');
    await expect(alert).toBeInTheDocument();
    await expect(canvas.getByText(/server error/i)).toBeVisible();
  }
})`,
            ...u.input.parameters?.docs?.source,
          },
          description: {
            story: `Server 500 — generic internal server error with no ValidationProblemDetails.errors.\r
The component falls through to the default switch branch and renders "Server error".`,
            ...u.input.parameters?.docs?.description,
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
    serverErrors: {
      title: 'One or more validation errors occurred.',
      status: 400,
      errors: {
        'ContactDetails.FirstName': ['First name is required.'],
        'ContactDetails.Phone': ['Phone number is not in a valid format.']
      }
    },
    prefixToRemove: 'ContactDetails.'
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const alert = canvas.getByTestId('form-error-summary');
    await expect(alert).toBeInTheDocument();
    await expect(canvas.getByText(/first name is required/i)).toBeVisible();
    await expect(canvas.getByText(/phone number is not in a valid format/i)).toBeVisible();
  }
})`,
            ...d.input.parameters?.docs?.source,
          },
          description: {
            story: `Validation errors — simulates 400-style ValidationProblemDetails with per-field errors\r
returned from the API after a failed submit.  The component renders a linked list of\r
field errors using the keyToLabel display names.`,
            ...d.input.parameters?.docs?.description,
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
    serverErrors: {
      title: 'Bad Request',
      status: 400
    },
    isWafViolation: true
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const alert = canvas.getByTestId('form-error-summary');
    await expect(alert).toBeInTheDocument();
    await expect(canvas.getByText(/an error has occurred/i)).toBeVisible();
    await expect(canvas.getByText(/invalid characters/i)).toBeVisible();
  }
})`,
            ...f.input.parameters?.docs?.source,
          },
          description: {
            story: `WAF violation — isWafViolation=true triggers the special "invalid characters" message\r
rather than a standard status-based error.`,
            ...f.input.parameters?.docs?.description,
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
    serverErrors: {
      title: 'Conflict',
      status: 409
    }
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId('form-error-summary')).toBeInTheDocument();
    await expect(canvas.getByText(/another person has already saved this page/i)).toBeVisible();
  }
})`,
            ...p.input.parameters?.docs?.source,
          },
          description: {
            story: `Conflict (409) — another user saved the page first; the component renders a specific\r
"Another person has already saved this page" message.`,
            ...p.input.parameters?.docs?.description,
          },
        },
      }));
  }))();
}
h();
export {
  p as ConflictError,
  u as ServerError,
  d as ValidationErrors,
  f as WAFViolation,
  m as __namedExportsOrder,
};
