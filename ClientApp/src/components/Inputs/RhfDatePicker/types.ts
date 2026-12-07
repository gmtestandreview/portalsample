import type { ReactNode } from 'react';

export interface DatePickerProps {
  /** Additional class name applied to the date field container. */
  containerClassName?: string;
  /** Prevents changing the date or opening the calendar. */
  disabled?: boolean;
  /** Overrides the generated date field id. */
  id?: string;
  /** Contextual help content displayed with the date field. */
  inlineHelp?: ReactNode;
  /** Shows the stored date as summary text instead of an interactive field. */
  isSummary?: boolean | undefined;
  /** Visible label for the date field and its summary value. */
  label: string;
  /** Latest selectable date, inclusive. */
  maxDate?: Date;
  /** Earliest selectable date, inclusive. */
  minDate?: Date;
  /** React Hook Form name used to read and update this field's value. */
  name: string;
  /** Shows the date field without allowing edits or opening the calendar. */
  readOnly?: boolean;
}
