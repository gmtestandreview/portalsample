import type { ChangeEventHandler, ReactNode } from 'react';

export interface SelectInputOption<T = string | number> {
  value: T;
  displayText: string;
  className?: string;
  disabled?: boolean;
  hidden?: boolean;
}

export interface SelectInputBaseProps<T = string | number> {
  label: string;
  inlineHelp?: ReactNode;
  options?: SelectInputOption<T>[];
  /** Value of the blank option when `addBlank` is set. */
  defaultValue?: T | '';
  defaultDisplayText?: string;
  className?: string;
  containerClassName?: string;
  name: string;
  id?: string;
  disabled?: boolean;
  isSummary?: boolean | undefined;
  addBlank?: boolean;
  /** Shows the selected option's text in a read-only box instead of a select. */
  readOnly?: boolean;
}

export interface SelectInputProps<
  T = string | number,
> extends SelectInputBaseProps<T> {
  displayHorizontally?: boolean;
  inlineHelpTitle?: string;
  onChange?: ChangeEventHandler<HTMLInputElement | HTMLSelectElement>;
  [key: string]: unknown;
}

/**
 * Props for the vertical, label-above select. The legacy `SelectInput` extras
 * (`displayHorizontally`, `inlineHelpTitle`) are added with their
 * first RHF consumer, not before.
 */
export interface RhfSelectInputProps<
  T extends string | number = string,
> extends SelectInputBaseProps<T> {
  /** Side effect run after the field value has been updated. */
  onChange?: (value: T | '') => void;
}
