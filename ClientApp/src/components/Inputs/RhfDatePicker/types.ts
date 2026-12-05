import type { ReactNode } from 'react';

export interface DatePickerProps {
  containerClassName?: string;
  disabled?: boolean;
  id?: string;
  inlineHelp?: ReactNode;
  isSummary?: boolean | undefined;
  label: string;
  maxDate?: Date;
  minDate?: Date;
  name: string;
  readOnly?: boolean;
}
