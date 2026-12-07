import type { ReactNode } from 'react';

export interface RhfCheckboxOption<T> {
  value: T;
  label: string;
  id?: string | undefined;
  disabled?: boolean | undefined;
  descriptor?: ReactNode;
}

export interface RhfCheckboxGroupProps<T> {
  /** React Hook Form path whose value is the array of selected option values. */
  name: string;
  /** Text shown as the checkbox group's legend. */
  legend: string;
  /** Optional base id for the group; defaults to `name` and is used to derive checkbox ids. */
  id?: string | undefined;
  /** Checkbox choices, each with a value and label and optional id, disabled state, and descriptor. */
  options: RhfCheckboxOption<T>[];
  /** Renders no checkbox group when true; render any selected-value summary separately. */
  isSummary?: boolean | undefined;
  /** Places the choices in a horizontal row instead of stacking them vertically. */
  displayHorizontally?: boolean | undefined;
  /** Help text shown above the choices. */
  inlineHelp?: string | undefined;
  /** Makes the help text collapsible under this title; used when `inlineHelp` is provided. */
  inlineHelpTitle?: string | undefined;
  /** Additional class name applied to the group's form container. */
  containerClassName?: string | undefined;
  /** Class name applied to the fieldset legend. */
  legendClassName?: string | undefined;
  /** Class name applied to each checkbox wrapper. */
  className?: string | undefined;
  /** Hides the group level validation message (used when a parent shows it). */
  supressFieldLevelMessages?: boolean | undefined;
  /** Side effect run after the selected values have been updated. */
  onChange?: ((selected: T[]) => void) | undefined;
}
