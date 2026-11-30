import { describe, it, expect, vi } from 'vitest';
import { act, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import * as Yup from 'yup';
import RhfTextInput from '../../../../ClientApp/src/components/Inputs/RhfTextInput';
import type { Hideable } from '../../../../ClientApp/src/components/forms/types';
import type { RhfFormProps } from '../../../../ClientApp/src/components/forms/RhfForm';
import { useRhfFormApi } from '../../../../ClientApp/src/components/forms/RhfForm/rhfFormApiContext';
import type AppLogger from '../../../../ClientApp/src/instrumentation/AppLogger';
import { renderRhfShell } from '../../helpers/rhfShell';

vi.mock(
  import('../../../../ClientApp/src/instrumentation/AppLogger'),
  (() =>
    ({
      default: {
        verbose: vi.fn<typeof AppLogger.verbose>(),
        error: vi.fn<typeof AppLogger.error>(),
        trace: vi.fn<typeof AppLogger.trace>(),
      },
    }) satisfies __ExactMockModule<__TestMockModule5>) as unknown as __DynamicPartialMockFactory<__TestMockModule5>,
);

interface Values {
  name: string;
  other: string;
}

const hard = Yup.object({
  name: Yup.string().required('Name is required'),
  other: Yup.string().required('Other is required'),
});
const soft = Yup.object({});

const fields = (
  <>
    <RhfTextInput name='name' label='Name' />
    <RhfTextInput name='other' label='Other' />
  </>
);

const SubmitBlockControls = () => {
  const { setSubmitBlocked } = useRhfFormApi();

  return (
    <>
      <button
        type='button'
        data-testid='block-submit'
        onClick={() => setSubmitBlocked(true)}
      >
        Block submit
      </button>
      <button
        type='button'
        data-testid='unblock-submit'
        onClick={() => setSubmitBlocked(false)}
      >
        Unblock submit
      </button>
    </>
  );
};

interface SetupOptions {
  initialValues?: Values;
  validateHard?: typeof hard;
  validateSoft?: typeof soft;
  hidingFields?: Hideable;
  onSaveAndExit?: (values: Values) => Promise<unknown>;
  noExitHandler?: boolean;
  noSchemas?: boolean;
}

const setup = (options: SetupOptions = {}) => {
  const onSubmit = vi.fn<RhfFormProps<Values>['onSubmit']>(() =>
    Promise.resolve(undefined),
  );
  const onSaveAndExit =
    options.onSaveAndExit ??
    vi.fn<(values: Values) => Promise<unknown>>(() =>
      Promise.resolve(undefined),
    );
  let validateHard: typeof hard | undefined;
  let validateSoft: typeof soft | undefined;
  if (!options.noSchemas) {
    validateHard = 'validateHard' in options ? options.validateHard : hard;
    validateSoft = 'validateSoft' in options ? options.validateSoft : soft;
  }
  const baseProps: RhfFormProps<Values> = {
    initialValues: options.initialValues ?? { name: '', other: '' },
    onSubmit,
    ...(validateHard === undefined ? {} : { validateHard }),
    ...(validateSoft === undefined ? {} : { validateSoft }),
    ...(options.hidingFields ? { hidingFields: options.hidingFields } : {}),
    ...(options.noExitHandler ? {} : { onSaveAndExit }),
  };
  const view = renderRhfShell<Values>(baseProps, fields);
  return {
    ...view,
    baseProps,
    onSubmit,
    onSaveAndExit,
    user: userEvent.setup(),
  };
};

// Let trailing async validation land inside act before the test moves on.
const settle = () =>
  act(async () => {
    await new Promise((resolve) => setTimeout(resolve, 50));
  });

describe('rhfForm shell behavior', () => {
  it('shows an error after the first blur, not before, and clears it on change', async () => {
    expect.hasAssertions();

    const { user } = setup();

    expect(screen.queryByText('Name is required')).toBeNull();

    await user.click(screen.getByLabelText('Name'));
    await user.tab();

    await expect(
      screen.findByText('Name is required'),
    ).resolves.toBeInTheDocument();
    expect(screen.queryByText('Other is required')).toBeNull();

    await user.type(screen.getByLabelText('Name'), 'a');
    await waitFor(() => {
      expect(screen.queryByText('Name is required')).toBeNull();
    });
  });

  it('shows every error after an invalid submit without moving focus or submitting', async () => {
    expect.hasAssertions();

    const { user, onSubmit } = setup();

    await user.click(screen.getByTestId('next'));

    await expect(
      screen.findByText('Name is required'),
    ).resolves.toBeInTheDocument();
    expect(screen.getByText('Other is required')).toBeInTheDocument();
    expect(onSubmit).not.toHaveBeenCalled();
    // shouldFocusError is off: the summary, not RHF, owns focus (D-2).
    expect(document.activeElement).toBe(screen.getByTestId('next'));
  });

  it('submits once on Enter', async () => {
    expect.hasAssertions();

    const { user, onSubmit } = setup();

    await user.type(screen.getByLabelText('Name'), 'abc');
    await user.type(screen.getByLabelText('Other'), 'xyz{Enter}');

    await waitFor(() => {
      expect(onSubmit).toHaveBeenCalledTimes(1);
    });

    expect(onSubmit).toHaveBeenCalledWith({ name: 'abc', other: 'xyz' });
  });

  it('blocks submission until the form API unblocks it', async () => {
    expect.hasAssertions();

    const onSubmit = vi.fn<RhfFormProps<Values>['onSubmit']>(() => undefined);
    renderRhfShell<Values>(
      {
        initialValues: { name: 'Ada', other: 'Lovelace' },
        onSubmit,
      },
      <>
        {fields}
        <SubmitBlockControls />
      </>,
    );
    const user = userEvent.setup();

    await user.click(screen.getByTestId('block-submit'));
    await user.click(screen.getByTestId('next'));
    expect(onSubmit).not.toHaveBeenCalled();

    await user.click(screen.getByTestId('unblock-submit'));
    await user.click(screen.getByTestId('next'));

    await waitFor(() => {
      expect(onSubmit).toHaveBeenCalledTimes(1);
    });
    expect(onSubmit).toHaveBeenCalledWith({ name: 'Ada', other: 'Lovelace' });
  });

  it('strips hidden fields and drops their validation errors', async () => {
    expect.hasAssertions();

    const { user, onSubmit } = setup({
      hidingFields: { other: true },
      initialValues: { name: '', other: 'hidden value' },
    });

    await user.type(screen.getByLabelText('Name'), 'abc');
    await user.click(screen.getByTestId('next'));

    await waitFor(() => {
      expect(onSubmit).toHaveBeenCalledTimes(1);
    });

    expect(onSubmit).toHaveBeenCalledWith({ name: 'abc' });
  });

  it('uses updated hidden rules after the form rerenders', async () => {
    expect.hasAssertions();

    const { user, onSubmit, rerenderShell, baseProps } = setup({
      hidingFields: {},
    });

    rerenderShell({ ...baseProps, hidingFields: { other: true } });
    await user.type(screen.getByLabelText('Name'), 'abc');
    await user.click(screen.getByTestId('next'));

    await waitFor(() => {
      expect(onSubmit).toHaveBeenCalledTimes(1);
    });

    expect(onSubmit).toHaveBeenCalledWith({ name: 'abc' });
  });

  it('save and exit validates softly and calls onSaveAndExit with the payload', async () => {
    expect.hasAssertions();

    const { user, onSubmit, onSaveAndExit } = setup({
      initialValues: { name: 'kept', other: '' },
    });

    await user.click(screen.getByTestId('save-and-exit'));

    await waitFor(() => {
      expect(onSaveAndExit).toHaveBeenCalledTimes(1);
    });

    expect(onSaveAndExit).toHaveBeenCalledWith({ name: 'kept' });
    expect(onSubmit).not.toHaveBeenCalled();
  });

  it('returns to the hard schema after a failed save and exit', async () => {
    expect.hasAssertions();

    const onSaveAndExit = vi.fn<(values: Values) => Promise<unknown>>(() =>
      Promise.reject(new Error('boom')),
    );
    const { user } = setup({ onSaveAndExit });

    await user.click(screen.getByTestId('save-and-exit'));
    await waitFor(() => {
      expect(onSaveAndExit).toHaveBeenCalledTimes(1);
    });
    await settle();

    // The previous shell kept the soft schema here (quirk Q1); this shell does not.
    await user.click(screen.getByLabelText('Name'));
    await user.tab();

    await expect(
      screen.findByText('Name is required'),
    ).resolves.toBeInTheDocument();
  });

  it('falls back to onSubmit for save and exit when no exit handler is given', async () => {
    expect.hasAssertions();

    const { user, onSubmit } = setup({
      noExitHandler: true,
      initialValues: { name: 'a', other: 'b' },
    });

    await user.click(screen.getByTestId('save-and-exit'));

    await waitFor(() => {
      expect(onSubmit).toHaveBeenCalledTimes(1);
    });
  });

  it('resets on a new initialValues object, not on a re-render with the same one', async () => {
    expect.hasAssertions();

    const { user, rerenderShell, baseProps } = setup();
    await user.type(screen.getByLabelText('Name'), 'typed');
    await user.click(screen.getByTestId('next'));
    await screen.findByText('Other is required');

    rerenderShell({ ...baseProps });
    await settle();

    expect(screen.getByLabelText<HTMLInputElement>('Name').value).toBe('typed');
    expect(screen.getByText('Other is required')).toBeInTheDocument();

    rerenderShell({
      ...baseProps,
      initialValues: { name: 'from server', other: '' },
    });
    await waitFor(() => {
      expect(screen.getByLabelText<HTMLInputElement>('Name').value).toBe(
        'from server',
      );
    });

    expect(screen.queryByText('Other is required')).toBeNull();
  });

  it('lets a form without schemas submit freely', async () => {
    expect.hasAssertions();

    const { user, onSubmit } = setup({
      noSchemas: true,
    });

    await user.click(screen.getByTestId('next'));

    await waitFor(() => {
      expect(onSubmit).toHaveBeenCalledTimes(1);
    });

    expect(onSubmit).toHaveBeenCalledWith({});
  });
});

describe('rhf form payload for an absent nested object', () => {
  it('omits the parent object when the user types then clears every nested field', async () => {
    expect.hasAssertions();

    interface Nested {
      name: string;
      contact?: { firstName?: string; lastName?: string };
    }
    const onSubmit = vi.fn<RhfFormProps<Nested>['onSubmit']>(() => undefined);

    renderRhfShell<Nested>(
      { initialValues: { name: 'Acme' }, onSubmit },
      <>
        <RhfTextInput name='contact.firstName' label='First name' />
        <RhfTextInput name='contact.lastName' label='Last name' />
      </>,
    );

    const user = userEvent.setup();
    const first = screen.getByLabelText('First name');
    const last = screen.getByLabelText('Last name');

    await user.type(first, 'Ada');
    await user.type(last, 'Lovelace');
    await user.clear(first);
    await user.clear(last);
    await user.click(screen.getByTestId('next'));

    await waitFor(() => {
      expect(onSubmit).toHaveBeenCalledTimes(1);
    });

    expect(onSubmit).toHaveBeenCalledWith({ name: 'Acme' });
  });

  it('keeps the parent object once a nested field has a value', async () => {
    expect.hasAssertions();

    interface Nested {
      name: string;
      contact?: { firstName?: string };
    }
    const onSubmit = vi.fn<RhfFormProps<Nested>['onSubmit']>(() => undefined);

    renderRhfShell<Nested>(
      { initialValues: { name: 'Acme' }, onSubmit },
      <RhfTextInput name='contact.firstName' label='First name' />,
    );

    const user = userEvent.setup();

    await user.type(screen.getByLabelText('First name'), 'Ada');
    await user.click(screen.getByTestId('next'));

    await waitFor(() => {
      expect(onSubmit).toHaveBeenCalledTimes(1);
    });

    expect(onSubmit).toHaveBeenCalledWith({
      name: 'Acme',
      contact: { firstName: 'Ada' },
    });
  });
});
