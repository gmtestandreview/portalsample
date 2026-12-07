import type { ReactNode } from 'react';
import type { RhfRules } from '../useRhfFieldA11y';
export interface RhfRadioOption<T = unknown> {
  /** Visible label associated with this radio option. */
  label: string;
  /** Typed value written to the form when this option is selected. */
  value: T;
  /** Unique id linking this option's radio input to its label. */
  id: string;
  /** Supporting content displayed beneath the option label. */
  descriptor?: ReactNode;
  /** Optional form content displayed beneath this option. */
  subFormField?: ReactNode;
  /** Disables this option when the group-level `disabled` prop is omitted. */
  disabled?: boolean | undefined;
}

export interface RhfRadioButtonGroupProps<T = unknown> {
  /** Places radio options in columns across a row instead of a vertical list. */
  displayHorizontally?: boolean | undefined;
  /** Contextual help content displayed with the radio group. */
  inlineHelp?: ReactNode;
  /** Expandable help heading shown when `inlineHelp` is provided. */
  inlineHelpTitle?: ReactNode;
  /** Radio options rendered in the group. */
  options: RhfRadioOption<T>[];
  /** React Hook Form name used to read and update the selected value. */
  name: string;
  /** Visible legend for the radio group. */
  legend: string;
  /** Overrides the generated fieldset and legend id. */
  id?: string | undefined;
  /** Side effect run after the field value has been updated. */
  onChange?: ((value: T) => void) | undefined;
  /** React Hook Form validation rules for the selected value. */
  rules?: RhfRules;
  /** Sets the disabled state for all options, overriding their individual setting when provided. */
  disabled?: boolean | undefined;
  /** Shows the selected option label as summary content instead of the radio group. */
  isSummary?: boolean | undefined;
  /** Additional class name applied to the radio group's container. */
  containerClassName?: string | undefined;
  /** Additional class name applied to the summary display. */
  className?: string | undefined;
}
