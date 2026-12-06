import userEvent from '@testing-library/user-event';
import { render, screen, waitFor } from '@testing-library/react';
import { useEffect } from 'react';
import type { ComponentProps, ReactNode } from 'react';
import { FormProvider, useForm, useFormContext } from 'react-hook-form';
import { describe, expect, it, vi } from 'vitest';
import RhfRadioButtonGroup from '@/components/Inputs/RhfRadioButtonGroup';

const options = [
  { label: 'All', value: 'all', id: 'opt-all' },
  { label: 'Open', value: 'open', id: 'opt-open' },
];

interface Values {
  status: string | boolean;
}

class SelectionValue {
  constructor(readonly code: string) {}
}

const ValueProbe = () => {
  const { watch } = useFormContext<Values>();
  return <output data-testid='value'>{String(watch('status'))}</output>;
};

const Harness = ({
  defaultValue = 'all',
  children,
}: Readonly<{ defaultValue?: string | boolean; children: ReactNode }>) => {
  const methods = useForm<Values>({ defaultValues: { status: defaultValue } });
  return (
    <FormProvider {...methods}>
      <form>{children}</form>
      <ValueProbe />
    </FormProvider>
  );
};

const GenericValueHarness = ({
  defaultValue,
  children,
}: Readonly<{
  defaultValue: object | symbol | null | undefined | '';
  children: ReactNode;
}>) => {
  const methods = useForm<{
    selection: object | symbol | null | undefined | '';
  }>();
  useEffect(() => {
    if (defaultValue !== undefined) {
      methods.setValue('selection', defaultValue);
    }
  }, [defaultValue, methods]);
  return (
    <FormProvider {...methods}>
      <form>{children}</form>
    </FormProvider>
  );
};

interface SubmittableProps {
  inlineHelp?: string | undefined;
  required?: boolean;
}

/** Group inside a submittable form, so tests can trigger validation. */
const Submittable = ({
  inlineHelp,
  required = true,
}: Readonly<SubmittableProps>) => {
  const methods = useForm<Values>({ defaultValues: { status: '' } });
  return (
    <FormProvider {...methods}>
      <form
        onSubmit={(event) => {
          void methods.handleSubmit(() => undefined)(event);
        }}
      >
        <RhfRadioButtonGroup
          name='status'
          id='q-status'
          legend='Status'
          options={options}
          {...(inlineHelp ? { inlineHelp } : {})}
          {...(required ? { rules: { required: 'Choose a status' } } : {})}
        />
        <button type='submit'>submit</button>
      </form>
    </FormProvider>
  );
};

const expectRadioGroupInitialState = (
  group: HTMLElement,
  inlineHelp: string | undefined,
) => {
  expect(group).toBe(screen.getByRole('radiogroup', { name: 'Status' }));
  expect(group.getAttribute('aria-invalid')).toBeNull();

  if (inlineHelp) {
    expect(screen.getByText(inlineHelp)).toHaveAttribute('slot', 'description');
  }
};

describe('rhf radio button group behavior', () => {
  it('checks the option matching the form value', () => {
    expect.hasAssertions();

    render(
      <Harness defaultValue='open'>
        <RhfRadioButtonGroup name='status' legend='Status' options={options} />
      </Harness>,
    );

    expect(screen.getByRole('radio', { name: 'Open' })).toBeChecked();
    expect(screen.getByRole('radio', { name: 'All' })).not.toBeChecked();
  });

  it('updates the form value and calls onChange when an option is chosen', async () => {
    expect.hasAssertions();

    const onChange =
      vi.fn<
        NonNullable<ComponentProps<typeof RhfRadioButtonGroup>['onChange']>
      >();
    render(
      <Harness>
        <RhfRadioButtonGroup
          name='status'
          legend='Status'
          options={options}
          onChange={onChange}
        />
      </Harness>,
    );

    await userEvent.click(screen.getByRole('radio', { name: 'Open' }));

    expect(screen.getByTestId('value')).toHaveTextContent('open');
    expect(screen.getByRole('radio', { name: 'Open' })).toBeChecked();
    expect(onChange).toHaveBeenCalledTimes(1);
  });

  it('keeps the typed value of boolean options', async () => {
    expect.hasAssertions();

    render(
      <Harness defaultValue={false}>
        <RhfRadioButtonGroup
          name='status'
          legend='Agree'
          options={[
            { label: 'Yes', value: true, id: 'agree-yes' },
            { label: 'No', value: false, id: 'agree-no' },
          ]}
        />
      </Harness>,
    );

    expect(screen.getByRole('radio', { name: 'No' })).toBeChecked();

    await userEvent.click(screen.getByRole('radio', { name: 'Yes' }));

    expect(screen.getByRole('radio', { name: 'Yes' })).toBeChecked();
    expect(screen.getByTestId('value')).toHaveTextContent('true');
  });

  it('checks only the selected object-valued option', async () => {
    expect.hasAssertions();

    const selected = new SelectionValue('selected');
    const other = new SelectionValue('other');
    render(
      <GenericValueHarness defaultValue={selected}>
        <RhfRadioButtonGroup
          name='selection'
          legend='Object selection'
          options={[
            { label: 'Other', value: other, id: 'object-other' },
            { label: 'Selected', value: selected, id: 'object-selected' },
          ]}
        />
      </GenericValueHarness>,
    );

    await waitFor(() => {
      expect(screen.getByRole('radio', { name: 'Selected' })).toBeChecked();
    });

    expect(screen.getByRole('radio', { name: 'Other' })).not.toBeChecked();
  });

  it('checks only the selected symbol-valued option', async () => {
    expect.hasAssertions();

    const selected = Symbol('selected');
    render(
      <GenericValueHarness defaultValue={selected}>
        <RhfRadioButtonGroup
          name='selection'
          legend='Symbol selection'
          options={[
            { label: 'Other', value: Symbol('other'), id: 'symbol-other' },
            { label: 'Selected', value: selected, id: 'symbol-selected' },
          ]}
        />
      </GenericValueHarness>,
    );

    await waitFor(() => {
      expect(screen.getByRole('radio', { name: 'Selected' })).toBeChecked();
    });

    expect(screen.getByRole('radio', { name: 'Other' })).not.toBeChecked();
  });

  it.each([
    { label: 'Null', value: null },
    { label: 'Undefined', value: undefined },
  ])('does not collide for a $label value', async ({ label, value }) => {
    expect.hasAssertions();

    render(
      <GenericValueHarness defaultValue={value}>
        <RhfRadioButtonGroup
          name='selection'
          legend='Nullish selection'
          options={[
            { label: 'Null', value: null, id: 'null-option' },
            { label: 'Undefined', value: undefined, id: 'undefined-option' },
            { label: 'Empty', value: '', id: 'empty-option' },
          ]}
        />
      </GenericValueHarness>,
    );

    await waitFor(() => {
      expect(screen.getByRole('radio', { name: label })).toBeChecked();
    });

    const otherLabels = ['Null', 'Undefined', 'Empty'].filter(
      (otherLabel) => otherLabel !== label,
    );
    otherLabels.forEach((otherLabel) => {
      expect(screen.getByRole('radio', { name: otherLabel })).not.toBeChecked();
    });
  });

  it('disables every option when the group is disabled', () => {
    expect.hasAssertions();

    render(
      <Harness>
        <RhfRadioButtonGroup
          name='status'
          legend='Status'
          options={options}
          disabled
        />
      </Harness>,
    );

    expect(screen.getByRole('radio', { name: 'All' })).toBeDisabled();
    expect(screen.getByRole('radio', { name: 'Open' })).toBeDisabled();
  });

  it('shows the validation message only after the group has been touched', async () => {
    expect.hasAssertions();

    const Invalid = () => {
      const methods = useForm<Values>({ defaultValues: { status: '' } });
      return (
        <FormProvider {...methods}>
          <button type='button' onClick={() => void methods.trigger()}>
            validate
          </button>
          <RhfRadioButtonGroup
            name='status'
            id='q-status'
            legend='Status'
            options={options}
            rules={{ required: 'Choose a status' }}
          />
        </FormProvider>
      );
    };
    render(<Invalid />);

    await userEvent.click(screen.getByText('validate'));

    expect(screen.queryByText('Choose a status')).not.toBeInTheDocument();

    // Tab into the group, then out of it, to blur without choosing an option.
    await userEvent.tab();

    expect(screen.getByRole('radio', { name: 'All' })).toHaveFocus();

    await userEvent.tab();

    const validationMessage = await screen.findByText('Choose a status');
    const group = screen.getByRole('radiogroup', { name: 'Status' });

    expect(group).toHaveAttribute('data-invalid', 'true');
    expect(group.getAttribute('aria-describedby')).toContain(
      validationMessage.id,
    );
  });

  it('renders the selected label as a summary when isSummary is set', () => {
    expect.hasAssertions();

    render(
      <Harness defaultValue='open'>
        <RhfRadioButtonGroup
          name='status'
          legend='Status'
          options={options}
          isSummary
        />
      </Harness>,
    );

    expect(screen.getByText('Open')).toBeInTheDocument();
    expect(screen.queryByRole('radio')).not.toBeInTheDocument();
  });

  it('renders nothing in summary mode when no value is selected', () => {
    expect.hasAssertions();

    render(
      <Harness defaultValue=''>
        <RhfRadioButtonGroup
          name='status'
          legend='Status'
          options={options}
          isSummary
        />
      </Harness>,
    );

    expect(screen.queryByText('Status')).not.toBeInTheDocument();
  });

  it('renders descriptors and linked sub-fields beside their option', () => {
    expect.hasAssertions();

    render(
      <Harness>
        <RhfRadioButtonGroup
          name='status'
          legend='Status'
          options={[
            {
              label: 'All',
              value: 'all',
              id: 'opt-all',
              descriptor: 'Every status',
              subFormField: <p>All sub-field</p>,
            },
            { label: 'Open', value: 'open', id: 'opt-open' },
          ]}
        />
      </Harness>,
    );

    expect(screen.getByText('Every status')).toBeInTheDocument();
    expect(screen.getByText('All sub-field')).toBeInTheDocument();
    expect(document.getElementById('opt-all-sub-field')).toBeInTheDocument();
    expect(screen.getByRole('radio', { name: 'Open' })).not.toHaveAttribute(
      'aria-controls',
    );
  });

  it('lays options out horizontally when requested', () => {
    expect.hasAssertions();

    render(
      <Harness>
        <RhfRadioButtonGroup
          name='status'
          legend='Status'
          options={options}
          displayHorizontally
        />
      </Harness>,
    );

    expect(
      screen.getByRole('radio', { name: 'All' }).closest('.radio-group'),
    ).toHaveClass('horizontal');
    expect(
      screen.getByRole('radio', { name: 'Open' }).closest('.radio-group'),
    ).toHaveClass('horizontal');
  });

  it('puts titled help inside a details control', () => {
    expect.hasAssertions();

    render(
      <Harness>
        <RhfRadioButtonGroup
          name='status'
          id='q-status'
          legend='Status'
          inlineHelp='Longer guidance'
          inlineHelpTitle='Need help?'
          options={options}
        />
      </Harness>,
    );

    expect(screen.getByText('Need help?')).toBeInTheDocument();
  });

  it('falls back to a placeholder when the summary value matches no option', () => {
    expect.hasAssertions();

    render(
      <Harness defaultValue='archived'>
        <RhfRadioButtonGroup
          name='status'
          legend='Status'
          options={options}
          isSummary
        />
      </Harness>,
    );

    expect(screen.getByText('No details added')).toBeInTheDocument();
  });

  it('leaves every option unchecked when the form has no value yet', () => {
    expect.hasAssertions();

    const Empty = () => {
      const methods = useForm<Partial<Values>>();
      return (
        <FormProvider {...methods}>
          <RhfRadioButtonGroup
            name='status'
            legend='Status'
            options={options}
          />
        </FormProvider>
      );
    };
    render(<Empty />);

    expect(screen.getByRole('radio', { name: 'All' })).not.toBeChecked();
    expect(screen.getByRole('radio', { name: 'Open' })).not.toBeChecked();
  });

  it.each([
    {
      case: 'help only',
      inlineHelp: 'Pick one',
      required: false,
      expectsValidation: false,
    },
    {
      case: 'error only',
      inlineHelp: undefined,
      required: true,
      expectsValidation: true,
    },
    {
      case: 'help and error',
      inlineHelp: 'Pick one',
      required: true,
      expectsValidation: true,
    },
  ])(
    'describes the radiogroup by $case ids and flags the group (not the radios) invalid only on error',
    async ({ inlineHelp, required, expectsValidation }) => {
      expect.hasAssertions();

      render(<Submittable inlineHelp={inlineHelp} required={required} />);
      const group = screen.getByRole('radiogroup', { name: 'Status' });
      const radios = screen.getAllByRole('radio');

      expectRadioGroupInitialState(group, inlineHelp);

      await userEvent.click(screen.getByText('submit'));

      await waitFor(() => {
        const validationMessage = screen.queryByText('Choose a status');

        expect(validationMessage !== null).toBe(expectsValidation);
      });

      expect(group.getAttribute('data-invalid')).toBe(
        expectsValidation ? 'true' : null,
      );

      radios.forEach((radio) => {
        expect(radio).not.toHaveAttribute('aria-invalid');
      });
    },
  );
});
