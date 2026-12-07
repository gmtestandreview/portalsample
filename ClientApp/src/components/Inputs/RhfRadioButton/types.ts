import type { ChangeEventHandler, ReactNode } from 'react';

export interface RadioButtonProps<T = unknown> {
  label: string;
  value: T;
  descriptor?: ReactNode;
  disabled?: boolean | undefined;
  id: string;
  name?: string;
  subFormField?: ReactNode;
  onChange?: ChangeEventHandler<any> | undefined;
  [key: string]: unknown;
}

export interface RhfRadioButtonProps<T = unknown> {
  /** Visible label associated with this radio option. */
  label: string;
  /** Typed value written to the form when this radio is selected. */
  value: T;
  /** Supporting content displayed beneath the label. */
  descriptor?: ReactNode;
  /** Prevents the user from selecting this radio. */
  disabled?: boolean | undefined;
  /** Unique id linking the radio input to its label. */
  id: string;
  /** React Hook Form name used to read and update the selected value. */
  name: string;
  /** Optional form content displayed beneath this radio option. */
  subFormField?: ReactNode;
  /** Side effect run after the field value has been set to `value`. */
  onChange?: ((value: T) => void) | undefined;
}
