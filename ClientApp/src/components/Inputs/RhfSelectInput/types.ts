import type { ChangeEventHandler, ReactNode } from 'react';

export interface SelectInputOption<T = string | number> {
  /** Typed value written to the form when this option is selected. */
  value: T;
  /** Text shown for the option and in summary or read-only display. */
  displayText: string;
  /** Additional class name applied to the option element. */
  className?: string;
  /** Prevents this option from being selected. */
  disabled?: boolean;
  /** Hides this option in the browser's select menu. */
  hidden?: boolean;
}

export interface SelectInputBaseProps<T = string | number> {
  /** Visible label for the select and its summary or read-only value. */
  label: string;
  /** Contextual help content displayed with the select. */
  inlineHelp?: ReactNode;
  /** Options available for selection. */
  options?: SelectInputOption<T>[];
  /** Value of the blank option when `addBlank` is set. */
  defaultValue?: T | '';
  /** Text shown for the blank option when `addBlank` is enabled. */
  defaultDisplayText?: string;
  /** Additional class name applied to the select element. */
  className?: string;
  /** Additional class name applied to the select's container. */
  containerClassName?: string;
  /** React Hook Form name used to read and update this field's value. */
  name: string;
  /** Overrides the generated select id. */
  id?: string;
  /** Prevents the user from changing the selected option. */
  disabled?: boolean;
  /** Shows the selected option's text as summary content; renders nothing when no value is selected. */
  isSummary?: boolean | undefined;
  /** Adds a blank option before the configured options. */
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
