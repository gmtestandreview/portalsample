'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import {
  C as t,
  T as n,
  _t as r,
  a as i,
  b as a,
  gt as o,
  n as s,
  r as c,
  s as l,
} from './iframe-CffCyD2k.js';
import { g as u } from './react-runtime-CRRwjgl8.js';
import { o as d, s as f } from './browser-X-SPwIES.js';
import { i as p, n as m, r as h, t as g } from './RhfAddressLookup-DUZmLLqC.js';
var _, v, y, b, x, S, C, w, T, E, D, O;
function k() {
  return (k = e(() => {
    (s(),
      a(),
      r(),
      f(),
      m(),
      p(),
      i(),
      (_ = u()),
      ({
        expect: v,
        screen: y,
        userEvent: b,
        within: x,
      } = __STORYBOOK_MODULE_TEST__),
      (S = o.get(`/api/address/*`, () =>
        d.json({
          matches: [
            {
              unqiueId: `addr-001`,
              displayText: `1 Main Street, Canberra ACT 2600`,
              addressLine1: `1 Main Street`,
              suburb: `Canberra`,
              state: `ACT`,
              postCode: `2600`,
            },
          ],
        }),
      )),
      (C = () => {
        let { setValue: e } = t(),
          r = n({ name: `streetAddress` }),
          { line1: i, suburb: a, state: o, postcode: s } = r;
        return (0, _.jsxs)(_.Fragment, {
          children: [
            (0, _.jsx)(`output`, {
              'aria-label': `Selected address`,
              children: [i, a, o, s].filter(Boolean).join(`, `),
            }),
            (0, _.jsx)(`button`, {
              type: `button`,
              onClick: () => {
                e(`streetAddress`, {
                  ...r,
                  line1: `2 External Street`,
                  isManuallyEntered: !0,
                });
              },
              children: `Set address from outside the lookup`,
            }),
          ],
        });
      }),
      (w = c.meta({
        title: `Components/Inputs/RhfAddressLookup`,
        component: g,
        decorators: [l],
      })),
      (T = w.story({
        args: {
          name: `streetAddress`,
          label: `Street address`,
          maxResults: 5,
          placeholder: `Start typing an address...`,
        },
        beforeEach({ msw: e }) {
          e.use(S);
        },
        parameters: {
          docs: { story: { inline: !1 } },
          portal: {
            rhf: {
              defaultValues: {
                streetAddress: {
                  searchText: ``,
                  addressLine1: ``,
                  suburb: ``,
                  state: ``,
                  postcode: ``,
                },
              },
            },
          },
        },
        render: () =>
          (0, _.jsxs)(_.Fragment, {
            children: [
              (0, _.jsx)(g, {
                name: `streetAddress`,
                label: `Street address`,
                maxResults: 5,
                placeholder: `Start typing an address...`,
              }),
              (0, _.jsx)(C, {}),
            ],
          }),
        play: async ({ canvasElement: e }) => {
          let t = x(e),
            n = b.setup(),
            r = t.getByRole(`combobox`);
          (await v(r).toBeVisible(), await n.type(r, `Main`));
          let i = await y.findByRole(`option`, {
            name: `1 Main Street, Canberra ACT 2600 (1 of 2)`,
          });
          (await v(i).toBeVisible(),
            await v(i).toHaveAccessibleName(
              `1 Main Street, Canberra ACT 2600 (1 of 2)`,
            ),
            await n.click(i),
            await v(r).toHaveValue(`1 Main Street, Canberra ACT 2600`),
            await v(t.getByLabelText(`Selected address`)).toHaveTextContent(
              `1 Main Street, Canberra, ACT, 2600`,
            ));
        },
      })),
      (E = w.story({
        args: { name: `streetAddress`, label: `Street address` },
        parameters: {
          portal: {
            rhf: {
              defaultValues: {
                streetAddress: {
                  line1: ``,
                  line2: ``,
                  line3: ``,
                  suburb: ``,
                  state: ``,
                  postcode: ``,
                },
              },
            },
          },
        },
        render: () => (0, _.jsx)(h, { name: `streetAddress` }),
        play: async ({ canvasElement: e }) => {
          let t = x(e),
            n = t.getByLabelText(/address line 1/i);
          await v(n).toBeVisible();
          let r = t.getByLabelText(/suburb/i);
          await v(r).toBeVisible();
        },
      })),
      (D = w.story({
        args: { name: `streetAddress`, label: `Street address` },
        parameters: {
          portal: {
            rhf: {
              defaultValues: {
                streetAddress: {
                  line1: ``,
                  line2: ``,
                  line3: ``,
                  suburb: ``,
                  state: ``,
                  postcode: ``,
                  searchText: ``,
                  isManuallyEntered: !1,
                },
              },
            },
          },
        },
        render: () =>
          (0, _.jsxs)(_.Fragment, {
            children: [
              (0, _.jsx)(g, { name: `streetAddress`, label: `Street address` }),
              (0, _.jsx)(C, {}),
            ],
          }),
        play: async ({ canvasElement: e }) => {
          let t = x(e);
          (await b
            .setup()
            .click(
              t.getByRole(`button`, {
                name: `Set address from outside the lookup`,
              }),
            ),
            await v(t.getByLabelText(/address line 1/i)).toHaveValue(
              `2 External Street`,
            ));
        },
      })),
      (O = [`Default`, `ManualEntry`, `ExternalFormUpdate`]),
      (T.input.parameters = {
        ...T.input.parameters,
        docs: {
          ...T.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  args: {
    name: 'streetAddress',
    label: 'Street address',
    maxResults: 5,
    placeholder: 'Start typing an address...'
  },
  beforeEach({
    msw
  }) {
    msw.use(addressSearchHandler);
  },
  parameters: {
    docs: {
      story: {
        inline: false
      }
    },
    portal: {
      rhf: {
        defaultValues: {
          streetAddress: {
            searchText: '',
            addressLine1: '',
            suburb: '',
            state: '',
            postcode: ''
          }
        }
      }
    }
  },
  render: () => <>\r
      <RhfAddressLookup name='streetAddress' label='Street address' maxResults={5} placeholder='Start typing an address...' />\r
      <AddressValueProbe />\r
    </>,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const user = userEvent.setup();
    const combobox = canvas.getByRole('combobox');
    await expect(combobox).toBeVisible();
    await user.type(combobox, 'Main');
    const addressOption = await screen.findByRole('option', {
      name: '1 Main Street, Canberra ACT 2600 (1 of 2)'
    });
    await expect(addressOption).toBeVisible();
    await expect(addressOption).toHaveAccessibleName('1 Main Street, Canberra ACT 2600 (1 of 2)');
    await user.click(addressOption);
    await expect(combobox).toHaveValue('1 Main Street, Canberra ACT 2600');
    await expect(canvas.getByLabelText('Selected address')).toHaveTextContent('1 Main Street, Canberra, ACT, 2600');
  }
})`,
            ...T.input.parameters?.docs?.source,
          },
        },
      }),
      (E.input.parameters = {
        ...E.input.parameters,
        docs: {
          ...E.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  args: {
    name: 'streetAddress',
    label: 'Street address'
  },
  parameters: {
    portal: {
      rhf: {
        defaultValues: {
          streetAddress: {
            line1: '',
            line2: '',
            line3: '',
            suburb: '',
            state: '',
            postcode: ''
          }
        }
      }
    }
  },
  render: () =>
  // Do not pass label — RhfManualAddressInput spreads extra props onto each
  // RhfTextInput via {...rest}, which would override their individual field labels.
  <RhfManualAddressInput name='streetAddress' />,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const line1 = canvas.getByLabelText(/address line 1/i);
    await expect(line1).toBeVisible();
    const suburb = canvas.getByLabelText(/suburb/i);
    await expect(suburb).toBeVisible();
  }
})`,
            ...E.input.parameters?.docs?.source,
          },
        },
      }),
      (D.input.parameters = {
        ...D.input.parameters,
        docs: {
          ...D.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  args: {
    name: 'streetAddress',
    label: 'Street address'
  },
  parameters: {
    portal: {
      rhf: {
        defaultValues: {
          streetAddress: {
            line1: '',
            line2: '',
            line3: '',
            suburb: '',
            state: '',
            postcode: '',
            searchText: '',
            isManuallyEntered: false
          }
        }
      }
    }
  },
  render: () => <>\r
      <RhfAddressLookup name='streetAddress' label='Street address' />\r
      <AddressValueProbe />\r
    </>,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const user = userEvent.setup();
    await user.click(canvas.getByRole('button', {
      name: 'Set address from outside the lookup'
    }));
    await expect(canvas.getByLabelText(/address line 1/i)).toHaveValue('2 External Street');
  }
})`,
            ...D.input.parameters?.docs?.source,
          },
        },
      }));
  }))();
}
k();
export {
  T as Default,
  D as ExternalFormUpdate,
  E as ManualEntry,
  O as __namedExportsOrder,
};
