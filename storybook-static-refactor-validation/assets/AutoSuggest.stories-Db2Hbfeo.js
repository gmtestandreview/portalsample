'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { a as t, n, r, s as i } from './iframe-CffCyD2k.js';
import { g as a } from './react-runtime-CRRwjgl8.js';
import { n as o, t as s } from './RhfAutoSuggestContainer-BnYqGqkx.js';
import { n as c, t as l } from './RhfAutoSuggest-CRuunEdB.js';
var u, d, f, p, m, h, g, _, v, y, b;
function x() {
  return (x = e(() => {
    (n(),
      c(),
      o(),
      t(),
      (u = a()),
      ({
        expect: d,
        fn: f,
        screen: p,
        userEvent: m,
        within: h,
      } = __STORYBOOK_MODULE_TEST__),
      (g = r.meta({
        title: `Components/Inputs/AutoSuggest`,
        component: l,
        subcomponents: { RhfAutoSuggestContainer: s },
        decorators: [i],
      })),
      (_ = g.story({
        args: {
          name: `suburb`,
          label: `Suburb`,
          getOptions: () =>
            Promise.resolve([
              { id: `opt-1`, displayText: `Sydney NSW`, value: `sydney-nsw` },
              {
                id: `opt-2`,
                displayText: `Sydney Olympic Park NSW`,
                value: `sydney-olympic-park-nsw`,
              },
              {
                id: `opt-3`,
                displayText: `Sydney Airport NSW`,
                value: `sydney-airport-nsw`,
              },
            ]),
          onSelectedOption: f(),
          placeholder: `Type to search...`,
        },
        parameters: { portal: { rhf: { defaultValues: { suburb: `` } } } },
        play: async ({ canvasElement: e }) => {
          let t = h(e),
            n = m.setup(),
            r = t.getByRole(`combobox`, { name: /suburb/i });
          await n.type(r, `syd`);
          let i = t.getByRole(`combobox`);
          (await d(i).toBeVisible(),
            await d(
              await p.findByRole(`option`, {
                name: `Sydney Olympic Park NSW (2 of 3)`,
              }),
            ).toBeVisible(),
            await n.keyboard(`{Escape}`),
            await d(p.queryByRole(`listbox`)).not.toBeInTheDocument());
        },
      })),
      (v = g.story({
        args: {
          name: `suburb`,
          label: `Suburb`,
          getOptions: () => Promise.resolve([]),
          onSelectedOption: f(),
          placeholder: `Type to search...`,
        },
        parameters: { portal: { rhf: { defaultValues: { suburb: `` } } } },
        play: async ({ canvasElement: e }) => {
          let t = h(e),
            n = m.setup(),
            r = t.getByRole(`combobox`, { name: /suburb/i });
          (await n.type(r, `xyz`), await d(r).toHaveValue(`xyz`));
          let i = await t.findByText(/no matches found/i);
          await d(i).toBeVisible();
        },
      })),
      (y = g.story({
        name: `Loading (AutoSuggestContainer)`,
        args: {
          name: `suburb`,
          label: `Suburb (loading state)`,
          getOptions: () => Promise.resolve([]),
          onSelectedOption: f(),
          placeholder: `Loading...`,
        },
        argTypes: {
          id: { table: { disable: !0 } },
          getOptions: { table: { disable: !0 } },
          selectedOption: { table: { disable: !0 } },
          inlineHelp: { table: { disable: !0 } },
        },
        parameters: { portal: { rhf: { defaultValues: { suburb: `` } } } },
        render: () =>
          (0, u.jsx)(s, {
            name: `suburb`,
            label: `Suburb (loading state)`,
            options: [],
            loading: !0,
            onSearchTermChange: f(),
            onCancel: f(),
            onSelectedOption: f(),
            placeholder: `Loading...`,
          }),
        play: async ({ canvasElement: e }) => {
          let t = h(e).getByText(/loading options/i);
          await d(t).toBeVisible();
        },
      })),
      (b = [`WithSuggestions`, `EmptyState`, `Loading`]),
      (_.input.parameters = {
        ..._.input.parameters,
        docs: {
          ..._.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  args: {
    name: 'suburb',
    label: 'Suburb',
    getOptions: () => Promise.resolve([{
      id: 'opt-1',
      displayText: 'Sydney NSW',
      value: 'sydney-nsw'
    }, {
      id: 'opt-2',
      displayText: 'Sydney Olympic Park NSW',
      value: 'sydney-olympic-park-nsw'
    }, {
      id: 'opt-3',
      displayText: 'Sydney Airport NSW',
      value: 'sydney-airport-nsw'
    }]),
    onSelectedOption: fn(),
    placeholder: 'Type to search...'
  },
  parameters: {
    portal: {
      rhf: {
        defaultValues: {
          suburb: ''
        }
      }
    }
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const user = userEvent.setup();
    const input = canvas.getByRole('combobox', {
      name: /suburb/i
    });
    await user.type(input, 'syd');
    const combobox = canvas.getByRole('combobox');
    await expect(combobox).toBeVisible();
    // Typing kicks off the async getOptions; asserting only that the combobox is still
    // visible passes before the results arrive, so React Aria opened its popover and
    // committed the option list after the story had ended. Queried through \`screen\`
    // rather than \`canvas\` because the popover renders in a portal, outside the canvas.
    // The accessible name carries the positional announcement AutoSuggestOptions builds,
    // "<displayText> (<n> of <total>)", not the bare display text.
    await expect(await screen.findByRole('option', {
      name: 'Sydney Olympic Park NSW (2 of 3)'
    })).toBeVisible();

    // Escape closes the suggestion list. Asserting it also leaves the combobox settled
    // before Storybook unmounts the story: left open, React Aria committed a
    // ComboBoxInner update during the next story in the file.
    await user.keyboard('{Escape}');
    await expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
  }
})`,
            ..._.input.parameters?.docs?.source,
          },
        },
      }),
      (v.input.parameters = {
        ...v.input.parameters,
        docs: {
          ...v.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  args: {
    name: 'suburb',
    label: 'Suburb',
    getOptions: () => Promise.resolve([]),
    onSelectedOption: fn(),
    placeholder: 'Type to search...'
  },
  parameters: {
    portal: {
      rhf: {
        defaultValues: {
          suburb: ''
        }
      }
    }
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const user = userEvent.setup();
    const input = canvas.getByRole('combobox', {
      name: /suburb/i
    });
    await user.type(input, 'xyz');
    await expect(input).toHaveValue('xyz');
    const noResult = await canvas.findByText(/no matches found/i);
    await expect(noResult).toBeVisible();
  }
})`,
            ...v.input.parameters?.docs?.source,
          },
        },
      }),
      (y.input.parameters = {
        ...y.input.parameters,
        docs: {
          ...y.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  name: 'Loading (AutoSuggestContainer)',
  args: {
    name: 'suburb',
    label: 'Suburb (loading state)',
    getOptions: () => Promise.resolve([]),
    onSelectedOption: fn(),
    placeholder: 'Loading...'
  },
  argTypes: {
    id: {
      table: {
        disable: true
      }
    },
    getOptions: {
      table: {
        disable: true
      }
    },
    selectedOption: {
      table: {
        disable: true
      }
    },
    inlineHelp: {
      table: {
        disable: true
      }
    }
  },
  parameters: {
    portal: {
      rhf: {
        defaultValues: {
          suburb: ''
        }
      }
    }
  },
  render: () => <RhfAutoSuggestContainer name='suburb' label='Suburb (loading state)' options={[]} loading={true} onSearchTermChange={fn()} onCancel={fn()} onSelectedOption={fn()} placeholder='Loading...' />,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const loadingText = canvas.getByText(/loading options/i);
    await expect(loadingText).toBeVisible();
  }
})`,
            ...y.input.parameters?.docs?.source,
          },
        },
      }));
  }))();
}
x();
export {
  v as EmptyState,
  y as Loading,
  _ as WithSuggestions,
  b as __namedExportsOrder,
};
