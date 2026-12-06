import userEvent from '@testing-library/user-event';
import { act, render, screen } from '@testing-library/react';
import { useEffect } from 'react';
import type { ReactNode } from 'react';
import { FormProvider, useForm, useFormContext } from 'react-hook-form';
import type { Resolver, UseFormReturn } from 'react-hook-form';
import { describe, expect, it, vi } from 'vitest';
import RhfSelectInput from '@/components/Inputs/RhfSelectInput';

const options = [
  { displayText: 'Certificate', value: 'cert' },
  { displayText: 'Manuals', value: 'manual', disabled: true },
];

interface Values {
  category: string | number | null;
}

let formMethods: UseFormReturn<Values> | undefined;

const ValueProbe = () => {
  const { watch } = useFormContext<Values>();
  return (
    <output data-testid='value'>{JSON.stringify(watch('category'))}</output>
  );
};

const Harness = ({
  defaultValue = '',
  resolver,
  children,
}: Readonly<{
  defaultValue?: string | number | null;
  resolver?: Resolver<Values>;
  children: ReactNode;
}>) => {
  const methods = useForm<Values>({
    defaultValues: { category: defaultValue },
    ...(resolver === undefined ? {} : { resolver }),
  });
  useEffect(() => {
    formMethods = methods;
  });
  return (
    <FormProvider {...methods}>
      <form>{children}</form>
      <ValueProbe />
    </FormProvider>
  );
};

const failingResolver: Resolver<Values> = () => ({
  values: {},
  errors: {
    category: { type: 'validation', message: 'Select a category' },
  },
});

const chooseOption = async (name: string) => {
  await userEvent.click(screen.getByRole('button'));
  await userEvent.click(await screen.findByRole('option', { name }));
};

describe('rhf select input behavior', () => {
  it('renders the label, a blank option and the given options', async () => {
    expect.hasAssertions();

    render(
      <Harness>
        <RhfSelectInput
          name='category'
          label='Category'
          options={options}
          addBlank
          containerClassName='extra'
          className='form-select-sm'
        />
      </Harness>,
    );

    const select = screen.getByRole('button');

    expect(select).toHaveAccessibleName(/Category/);
    expect(select).toHaveClass('form-select-sm');

    await userEvent.click(select);

    await expect(
      screen.findByRole('option', { name: 'Please select' }),
    ).resolves.toBeInTheDocument();

    expect(screen.getByRole('option', { name: 'Manuals' })).toHaveAttribute(
      'aria-disabled',
      'true',
    );
  });

  it('uses a custom blank label and renders no options when none are given', async () => {
    expect.hasAssertions();

    render(
      <Harness>
        <RhfSelectInput
          name='category'
          label='Category'
          addBlank
          defaultDisplayText='Select'
        />
      </Harness>,
    );

    await userEvent.click(screen.getByRole('button'));

    await expect(screen.findAllByRole('option')).resolves.toHaveLength(1);

    expect(screen.getByRole('option', { name: 'Select' })).toBeInTheDocument();
  });

  it('omits the blank option unless asked for', async () => {
    expect.hasAssertions();

    render(
      <Harness>
        <RhfSelectInput name='category' label='Category' options={options} />
      </Harness>,
    );

    await userEvent.click(screen.getByRole('button'));

    await expect(screen.findAllByRole('option')).resolves.toHaveLength(2);
  });

  it('shows the form value and applies the id and disabled state', () => {
    expect.hasAssertions();

    render(
      <Harness defaultValue='cert'>
        <RhfSelectInput
          name='category'
          id='category-select'
          label='Category'
          options={options}
          disabled
        />
      </Harness>,
    );

    const select = screen.getByRole('button');

    expect(select).toHaveTextContent('Certificate');
    expect(select).toHaveAttribute('id', 'category-select');
    expect(select).toBeDisabled();
  });

  it('stores the chosen option and calls onChange with it', async () => {
    expect.hasAssertions();

    const onChange = vi.fn<() => void>();
    render(
      <Harness>
        <RhfSelectInput
          name='category'
          label='Category'
          options={options}
          addBlank
          onChange={onChange}
        />
      </Harness>,
    );

    await chooseOption('Certificate');

    expect(screen.getByTestId('value')).toHaveTextContent('"cert"');
    expect(onChange).toHaveBeenCalledWith('cert');
  });

  it('keeps the typed value of numeric options', async () => {
    expect.hasAssertions();

    render(
      <Harness>
        <RhfSelectInput<number>
          name='category'
          label='Count'
          options={[
            { displayText: 'One', value: 1 },
            { displayText: 'Two', value: 2 },
          ]}
        />
      </Harness>,
    );

    await userEvent.click(screen.getByRole('button'));
    await userEvent.click(await screen.findByRole('option', { name: 'Two' }));

    expect(screen.getByTestId('value')).toHaveTextContent('2');
  });

  it('stores the blank option value when it is chosen again', async () => {
    expect.hasAssertions();

    const onChange = vi.fn<() => void>();
    render(
      <Harness defaultValue='cert'>
        <RhfSelectInput
          name='category'
          label='Category'
          options={options}
          addBlank
          onChange={onChange}
        />
      </Harness>,
    );

    await chooseOption('Please select');

    expect(screen.getByTestId('value')).toHaveTextContent('""');
    expect(onChange).toHaveBeenCalledWith('');
  });

  it('updates the form value without an onChange callback', async () => {
    expect.hasAssertions();

    render(
      <Harness>
        <RhfSelectInput name='category' label='Category' options={options} />
      </Harness>,
    );

    await chooseOption('Certificate');

    expect(screen.getByTestId('value')).toHaveTextContent('"cert"');
  });

  it('treats a null form value as the blank selection', () => {
    expect.hasAssertions();

    render(
      <Harness defaultValue={null}>
        <RhfSelectInput
          name='category'
          label='Category'
          options={options}
          addBlank
        />
      </Harness>,
    );

    expect(screen.getByRole('button')).toHaveAccessibleName(/Category/);
  });

  it('shows the blank option for a value that matches no option', () => {
    expect.hasAssertions();

    render(
      <Harness defaultValue='cert'>
        <RhfSelectInput name='category' label='Category' addBlank />
      </Harness>,
    );

    expect(screen.getByRole('button')).toHaveAccessibleName(/Category/);
  });

  it('shows the validation message only after a submit attempt', async () => {
    expect.hasAssertions();

    render(
      <Harness resolver={failingResolver}>
        <RhfSelectInput name='category' label='Category' options={options} />
      </Harness>,
    );
    const select = screen.getByRole('button');

    expect(screen.queryByText('Select a category')).not.toBeInTheDocument();

    await act(async () => {
      await formMethods?.handleSubmit(() => undefined)();
    });

    expect(screen.getByText('Select a category')).toHaveClass(
      'form-validation-message',
    );
    expect(select).toHaveAccessibleDescription('Select a category');
    expect(select.closest('.form-field-container')).toHaveAttribute(
      'data-invalid',
      'true',
    );
  });

  it('has no aria-describedby or aria-invalid while the field is valid', () => {
    expect.hasAssertions();

    render(
      <Harness>
        <RhfSelectInput name='category' label='Category' options={options} />
      </Harness>,
    );

    const select = screen.getByRole('button');

    expect(select).not.toHaveAttribute('aria-describedby');
    expect(select).not.toHaveAttribute('aria-invalid');
  });

  it('shows the validation message once the field has been touched', async () => {
    expect.hasAssertions();

    render(
      <Harness resolver={failingResolver}>
        <RhfSelectInput name='category' label='Category' options={options} />
        <button type='button'>Elsewhere</button>
      </Harness>,
    );

    await userEvent.click(screen.getByRole('button', { name: /Category/ }));
    await userEvent.keyboard('{Escape}');
    await userEvent.tab();
    await act(async () => {
      await formMethods?.trigger();
    });

    expect(screen.getByText('Select a category')).toBeInTheDocument();
  });

  it('renders inline help and links it to the select', () => {
    expect.hasAssertions();

    render(
      <Harness>
        <RhfSelectInput
          name='category'
          label='Category'
          options={options}
          inlineHelp='Pick the closest match'
        />
      </Harness>,
    );

    expect(screen.getByRole('button')).toHaveAccessibleDescription(
      'Pick the closest match',
    );
  });

  it('describes the select by both the help and the validation message', async () => {
    expect.hasAssertions();

    render(
      <Harness resolver={failingResolver}>
        <RhfSelectInput
          name='category'
          label='Category'
          options={options}
          inlineHelp='Pick the closest match'
        />
      </Harness>,
    );

    await act(async () => {
      await formMethods?.handleSubmit(() => undefined)();
    });

    expect(screen.getByRole('button')).toHaveAccessibleDescription(
      'Pick the closest match Select a category',
    );
  });

  it('renders a summary line for the selected option', () => {
    expect.hasAssertions();

    render(
      <Harness defaultValue='cert'>
        <RhfSelectInput
          name='category'
          label='Category'
          options={options}
          isSummary
        />
      </Harness>,
    );

    expect(screen.getByText('Category')).toBeInTheDocument();
    expect(screen.getByText('Certificate')).toBeInTheDocument();
    expect(screen.queryByRole('button')).not.toBeInTheDocument();
  });

  it('renders an empty summary value when the selection matches no option', () => {
    expect.hasAssertions();

    render(
      <Harness defaultValue='other'>
        <RhfSelectInput name='category' label='Category' isSummary />
      </Harness>,
    );

    expect(screen.getByText('Category')).toBeInTheDocument();
  });

  it('renders nothing in summary mode when no value is selected', () => {
    expect.hasAssertions();

    const { container } = render(
      <Harness>
        <RhfSelectInput
          name='category'
          label='Category'
          options={options}
          isSummary
        />
      </Harness>,
    );

    expect(container.querySelector('form')).toBeEmptyDOMElement();
  });

  it('renders the selected display text in a read-only box when readOnly', () => {
    expect.hasAssertions();

    render(
      <Harness defaultValue='cert'>
        <RhfSelectInput
          name='category'
          label='Category'
          options={options}
          inlineHelp='Some help'
          readOnly
        />
      </Harness>,
    );

    const box = screen.getByRole('textbox', { name: 'Category' });

    expect(box).toHaveValue('Certificate');
    expect(box).toHaveAttribute('readonly');
    expect(screen.queryByRole('button')).not.toBeInTheDocument();
    expect(screen.getByText('Some help')).toBeInTheDocument();
  });

  it('falls back to the raw value in the read-only box when no option matches', () => {
    expect.hasAssertions();

    render(
      <Harness defaultValue='unknown-id'>
        <RhfSelectInput
          name='category'
          label='Category'
          options={options}
          readOnly
        />
      </Harness>,
    );

    expect(screen.getByRole('textbox', { name: 'Category' })).toHaveValue(
      'unknown-id',
    );
  });
});
