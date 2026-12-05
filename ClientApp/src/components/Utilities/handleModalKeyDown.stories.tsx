import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent } from 'storybook/test';
import { handleModalKeyDown } from './handleModalKeyDown';

interface ModalFixtureProps {
  empty?: boolean;
  preventFirstTab?: boolean;
}

const ModalFixture = ({
  empty = false,
  preventFirstTab = false,
}: ModalFixtureProps) => {
  const dialogProps = {
    'aria-label': 'Keyboard focus trap',
    onKeyDown: handleModalKeyDown,
    role: 'dialog' as const,
    tabIndex: -1,
  };

  return (
    <>
      <button type='button'>Outside control</button>
      <div {...dialogProps}>
        {!empty && (
          <>
            <a href='#first-control'>First control</a>
            <button type='button'>Middle control</button>
            <button disabled type='button'>
              Disabled control
            </button>
            <button tabIndex={-1} type='button'>
              Programmatic control
            </button>
            <div inert>
              <button type='button'>Inert control</button>
            </div>
            <button style={{ display: 'none' }} type='button'>
              Display hidden control
            </button>
            <button style={{ visibility: 'hidden' }} type='button'>
              Visibility hidden control
            </button>
            <button
              onKeyDown={
                preventFirstTab
                  ? (event) => {
                      if (event.key === 'Tab') event.preventDefault();
                    }
                  : undefined
              }
              type='button'
            >
              Last control
            </button>
          </>
        )}
      </div>
    </>
  );
};

const meta = {
  component: ModalFixture,
  title: 'Components/Utilities/handleModalKeyDown',
  tags: ['!autodocs'],
  args: {
    empty: false,
    preventFirstTab: false,
  },
} satisfies Meta<typeof ModalFixture>;

export default meta;
type Story = StoryObj<typeof meta>;

export const WrapsFocus = {
  play: async ({ canvas }) => {
    const dialog = canvas.getByRole('dialog', { name: 'Keyboard focus trap' });
    const first = canvas.getByRole('link', { name: 'First control' });
    const middle = canvas.getByRole('button', { name: 'Middle control' });
    const last = canvas.getByRole('button', { name: 'Last control' });

    first.focus();
    await userEvent.tab({ shift: true });
    await expect(last).toHaveFocus();

    await userEvent.tab();
    await expect(first).toHaveFocus();

    middle.focus();
    await userEvent.tab({ shift: true });
    await expect(first).toHaveFocus();

    dialog.focus();
    await userEvent.keyboard('{Tab}');
    await expect(first).toHaveFocus();

    dialog.focus();
    await userEvent.tab({ shift: true });
    await expect(last).toHaveFocus();

    first.focus();
    await userEvent.keyboard('{ArrowDown}');
    await expect(first).toHaveFocus();
  },
} satisfies Story;

export const AlreadyPreventedTab = {
  args: {
    preventFirstTab: true,
  },
  play: async ({ canvas }) => {
    const last = canvas.getByRole('button', { name: 'Last control' });
    last.focus();
    await userEvent.tab();
    await expect(last).toHaveFocus();
  },
} satisfies Story;

export const NoFocusableControls = {
  args: {
    empty: true,
  },
  play: async ({ canvas }) => {
    const dialog = canvas.getByRole('dialog', { name: 'Keyboard focus trap' });
    dialog.focus();
    await userEvent.keyboard('{Tab}');
    await expect(dialog).toHaveFocus();
  },
} satisfies Story;
