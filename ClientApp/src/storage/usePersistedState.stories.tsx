import { useEffect, useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent, within } from 'storybook/test';
import usePersistedState from './usePersistedState';

const DEFAULT_ID = 'storybook-persisted-state';
const ALTERNATE_ID = `${DEFAULT_ID}-alternate`;
const SAVED_ID = `${DEFAULT_ID}-saved`;
const DIRECT_ID = `${DEFAULT_ID}-direct`;
const NO_STORAGE_ID = `${DEFAULT_ID}-no-storage`;
const SESSION_STORAGE_DESCRIPTOR = Object.getOwnPropertyDescriptor(
  globalThis,
  'sessionStorage',
);

const restoreSessionStorage = () => {
  if (SESSION_STORAGE_DESCRIPTOR) {
    Object.defineProperty(
      globalThis,
      'sessionStorage',
      SESSION_STORAGE_DESCRIPTOR,
    );
  } else {
    Reflect.deleteProperty(globalThis, 'sessionStorage');
  }
};

const DirectInitialValueHarness = () => {
  const [value] = usePersistedState(7, DIRECT_ID);
  return <output aria-label='Persisted value'>{value}</output>;
};

const SavedInitialValueHarness = () => {
  const [value] = usePersistedState(7, SAVED_ID);
  return <output aria-label='Persisted value'>{value}</output>;
};

const NoStorageHarness = () => {
  const [value, , clear] = usePersistedState(7, NO_STORAGE_ID);

  useEffect(() => {
    restoreSessionStorage();
  }, []);

  return (
    <section>
      <output aria-label='Persisted value'>{value}</output>
      <button
        type='button'
        onClick={() => {
          clear();
        }}
      >
        Clear without storage
      </button>
    </section>
  );
};
const PersistedStateHarness = () => {
  const [id, setId] = useState(DEFAULT_ID);
  const [value, setValue, clear] = usePersistedState(() => 7, id);

  return (
    <section>
      <output aria-label='Persisted value'>{value}</output>
      <button
        type='button'
        onClick={() => {
          setValue(12);
        }}
      >
        Set value
      </button>
      <button
        type='button'
        onClick={() => {
          setValue((current) => current + 1);
        }}
      >
        Increment value
      </button>
      <button
        type='button'
        onClick={() => {
          clear();
        }}
      >
        Clear saved value
      </button>
      <button
        type='button'
        onClick={() => {
          clear(true);
        }}
      >
        Reset value
      </button>
      <button
        type='button'
        onClick={() => {
          setId(ALTERNATE_ID);
        }}
      >
        Switch storage key
      </button>
    </section>
  );
};

const meta = {
  component: PersistedStateHarness,
  title: 'Storage/usePersistedState',
} satisfies Meta<typeof PersistedStateHarness>;

export default meta;
type Story = StoryObj<typeof meta>;

export const PersistsAndRestoresState: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const value = canvas.getByLabelText('Persisted value');

    await userEvent.click(canvas.getByRole('button', { name: 'Set value' }));
    await expect(value).toHaveTextContent('12');
    await userEvent.click(canvas.getByRole('button', { name: 'Reset value' }));
    await expect(value).toHaveTextContent('7');
    await expect(globalThis.sessionStorage.getItem(`state:${DEFAULT_ID}`)).toBe(
      '7',
    );

    await userEvent.click(
      canvas.getByRole('button', { name: 'Increment value' }),
    );
    await expect(value).toHaveTextContent('8');

    await userEvent.click(
      canvas.getByRole('button', { name: 'Clear saved value' }),
    );
    await expect(value).toHaveTextContent('8');
    await expect(
      globalThis.sessionStorage.getItem(`state:${DEFAULT_ID}`),
    ).toBeNull();

    globalThis.sessionStorage.setItem(`state:${ALTERNATE_ID}`, '19');
    await userEvent.click(
      canvas.getByRole('button', { name: 'Switch storage key' }),
    );
    await expect(value).toHaveTextContent('19');
    await expect(
      globalThis.sessionStorage.getItem(`state:${ALTERNATE_ID}`),
    ).toBe('19');
  },
};

export const UsesLiteralInitialValue: Story = {
  render: () => <DirectInitialValueHarness />,
  play: async ({ canvasElement }) => {
    await expect(
      within(canvasElement).getByLabelText('Persisted value'),
    ).toHaveTextContent('7');
  },
};

export const PreservesMatchingSavedValue: Story = {
  render: () => {
    globalThis.sessionStorage.setItem(`state:${SAVED_ID}`, '7');
    return <SavedInitialValueHarness />;
  },
  play: async ({ canvasElement }) => {
    await expect(
      within(canvasElement).getByLabelText('Persisted value'),
    ).toHaveTextContent('7');
  },
};

export const RendersWithoutSessionStorage: Story = {
  render: () => {
    Object.defineProperty(globalThis, 'sessionStorage', {
      configurable: true,
      value: undefined,
    });
    return <NoStorageHarness />;
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const value = canvas.getByLabelText('Persisted value');
    await expect(value).toHaveTextContent('7');
    await userEvent.click(
      canvas.getByRole('button', { name: 'Clear without storage' }),
    );
    await expect(value).toHaveTextContent('7');
  },
};
