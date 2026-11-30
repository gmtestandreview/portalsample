import { render, screen } from '@testing-library/react';
import type { ReactNode } from 'react';
import { describe, expect, it } from 'vitest';
import RhfTextReadOnly from '@/components/Inputs/RhfTextReadOnly';
import { FieldHarness } from './rhfTestHarness';

interface Values {
  reference: string | number | null | { text: string };
}

const Harness = ({
  defaultValue = 'NMI-2026-0142',
  children,
}: Readonly<{
  defaultValue?: Values['reference'];
  children: ReactNode;
}>) => (
  <FieldHarness<Values> field='reference' defaultValue={defaultValue}>
    {children}
  </FieldHarness>
);

describe('rhf text read-only behavior', () => {
  it('renders a labelled read-only field with the form value and default attributes', () => {
    expect.hasAssertions();

    render(
      <Harness>
        <RhfTextReadOnly name='reference' label='Reference number' />
      </Harness>,
    );

    const input = screen.getByRole('textbox', { name: 'Reference number' });

    expect(input).toHaveValue('NMI-2026-0142');
    expect(input).toHaveAttribute('readonly');
    expect(input).toHaveAttribute('id', 'reference');
    expect(input).toHaveAttribute('name', 'reference');
    expect(input).toHaveAttribute('type', 'text');
  });

  it('applies custom classes to the field and its container', () => {
    expect.hasAssertions();

    render(
      <Harness>
        <RhfTextReadOnly
          name='reference'
          label='Reference number'
          className='extra-field-class'
          containerClassName='extra-container-class'
        />
      </Harness>,
    );

    const input = screen.getByRole('textbox', { name: 'Reference number' });

    expect(input).toHaveClass(
      'form-field',
      'form-text-input-read',
      'extra-field-class',
    );
    expect(input.closest('.form-field-container')).toHaveClass(
      'extra-container-class',
    );
    expect(input).not.toHaveAttribute('aria-describedby');
  });

  it('uses an explicit value when provided and falls back to the form value for an empty override', () => {
    expect.hasAssertions();

    const { rerender } = render(
      <Harness defaultValue='Form value'>
        <RhfTextReadOnly
          name='reference'
          label='Reference number'
          value='Explicit value'
          type='email'
        />
      </Harness>,
    );

    const input = screen.getByRole('textbox', { name: 'Reference number' });

    expect(input).toHaveValue('Explicit value');
    expect(input).toHaveAttribute('type', 'email');

    rerender(
      <Harness defaultValue='Form value'>
        <RhfTextReadOnly
          name='reference'
          label='Reference number'
          value=''
          type=''
        />
      </Harness>,
    );

    expect(input).toHaveValue('Form value');
    expect(input).toHaveAttribute('type', 'text');
  });

  it('converts numeric form values to text and renders null values as empty', () => {
    expect.hasAssertions();

    const { unmount } = render(
      <Harness defaultValue={42}>
        <RhfTextReadOnly name='reference' label='Reference number' />
      </Harness>,
    );

    expect(screen.getByRole('textbox')).toHaveValue('42');

    unmount();

    render(
      <Harness defaultValue={null}>
        <RhfTextReadOnly name='reference' label='Reference number' />
      </Harness>,
    );

    expect(screen.getByRole('textbox')).toHaveValue('');
  });

  it('shows untitled inline help and associates it with the field', () => {
    expect.hasAssertions();

    render(
      <Harness>
        <RhfTextReadOnly
          name='reference'
          label='Reference number'
          inlineHelp='This reference is assigned automatically.'
        />
      </Harness>,
    );

    const input = screen.getByRole('textbox', { name: 'Reference number' });
    const help = screen.getByText('This reference is assigned automatically.');

    expect(help).toHaveAttribute('id', 'help-reference');
    expect(input).toHaveAttribute('aria-describedby', 'help-reference');
  });

  it('shows titled inline help in a details disclosure', () => {
    expect.hasAssertions();

    const { container } = render(
      <Harness>
        <RhfTextReadOnly
          name='reference'
          label='Reference number'
          inlineHelp='This reference is assigned automatically.'
          inlineHelpTitle='About this value'
        />
      </Harness>,
    );

    const input = screen.getByRole('textbox', { name: 'Reference number' });

    expect(screen.getByText('About this value')).toBeInTheDocument();
    expect(
      screen.getByText('This reference is assigned automatically.'),
    ).toBeInTheDocument();
    expect(container.querySelector('details')).toHaveAttribute(
      'id',
      'help-reference',
    );
    expect(input).toHaveAttribute('aria-describedby', 'help-reference');
  });

  it('renders the RHF value as a summary instead of a form control', () => {
    expect.hasAssertions();

    render(
      <Harness defaultValue='Summary value'>
        <RhfTextReadOnly name='reference' label='Reference number' isSummary />
      </Harness>,
    );

    expect(screen.getByText('Reference number')).toBeInTheDocument();
    expect(screen.getByText('Summary value')).toBeInTheDocument();
    expect(screen.queryByRole('textbox')).not.toBeInTheDocument();
  });
});
