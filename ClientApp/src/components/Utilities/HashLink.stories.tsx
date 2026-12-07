import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent, waitFor, within } from 'storybook/test';
import HashLink from './hashLink';

const HashLinkHarness = () => (
  <>
    <div className='accordion-item'>
      <button
        className='accordion-button collapsed'
        onClick={(event) => {
          event.currentTarget.dataset['clicked'] = 'true';
        }}
        type='button'
      >
        Expand target
      </button>
      <div className='accordion-collapse collapse'>
        <div id='accordion-target' tabIndex={-1}>
          Accordion target
        </div>
      </div>
    </div>
    <HashLink
      aria='Jump to accordion target'
      to='#accordion-target'
      scrollToBlock='center'
    >
      Jump to accordion target
    </HashLink>
    <HashLink aria='Jump to plain target' to='#plain-target'>
      Jump to plain target
    </HashLink>
    <HashLink aria='Jump to missing target' to='#missing-target'>
      Jump to missing target
    </HashLink>
    <div id='plain-target' tabIndex={-1}>
      Plain target
    </div>
  </>
);

const meta = {
  component: HashLinkHarness,
  title: 'Utilities/HashLink',
} satisfies Meta<typeof HashLinkHarness>;

export default meta;
type Story = StoryObj<typeof meta>;

export const NavigatesToHashTargets: Story = {
  args: { to: '#accordion-target' },
  render: () => <HashLinkHarness />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const accordionTarget =
      canvasElement.querySelector<HTMLElement>('#accordion-target');
    const plainTarget =
      canvasElement.querySelector<HTMLElement>('#plain-target');
    if (!accordionTarget || !plainTarget) {
      throw new Error('Expected both hash targets to render.');
    }

    let accordionScrollOptions: boolean | ScrollIntoViewOptions | undefined;
    let plainScrollOptions: boolean | ScrollIntoViewOptions | undefined;
    accordionTarget.scrollIntoView = (options) => {
      accordionScrollOptions = options;
    };
    plainTarget.scrollIntoView = (options) => {
      plainScrollOptions = options;
    };

    await userEvent.click(
      await canvas.findByRole('link', { name: 'Jump to accordion target' }),
    );
    await waitFor(async () => {
      await expect(accordionScrollOptions).toEqual({
        behavior: 'smooth',
        block: 'center',
      });
    });
    await expect(
      accordionTarget
        .closest('.accordion-collapse')
        ?.classList.contains('show'),
    ).toBe(true);
    await expect(
      canvasElement.querySelector<HTMLElement>('.accordion-button')?.dataset[
        'clicked'
      ],
    ).toBe('true');
    await expect(document.activeElement).toBe(accordionTarget);

    await userEvent.click(
      await canvas.findByRole('link', { name: 'Jump to plain target' }),
    );
    await waitFor(async () => {
      await expect(plainScrollOptions).toEqual({ behavior: 'smooth' });
    });
    await expect(document.activeElement).toBe(plainTarget);
    await userEvent.click(
      await canvas.findByRole('link', { name: 'Jump to missing target' }),
    );
  },
};
