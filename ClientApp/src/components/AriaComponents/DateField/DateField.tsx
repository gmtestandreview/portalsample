'use client';
import {
  DateField as AriaDateField,
  type DateFieldProps as AriaDateFieldProps,
  DateInput as AriaDateInput,
  type DateInputProps,
  DateSegment as AriaDateSegment,
  type DateSegmentProps,
  type DateValue,
  type ValidationResult,
} from 'react-aria-components/DateField';
import { Label, FieldError, Description } from '../Form/Form';
import './DateField.css';

export interface DateFieldProps<
  T extends DateValue,
> extends AriaDateFieldProps<T> {
  label?: string;
  description?: string;
  errorMessage?: string | ((validation: ValidationResult) => string);
}

/** Provides a segmented field for entering a date. */
export const DateField = <T extends DateValue>({
  label,
  description,
  errorMessage,
  ...props
}: Readonly<DateFieldProps<T>>) => {
  return (
    <AriaDateField {...props}>
      <Label>{label}</Label>
      <DateInput>{(segment) => <DateSegment segment={segment} />}</DateInput>
      {description && <Description>{description}</Description>}
      <FieldError>{errorMessage}</FieldError>
    </AriaDateField>
  );
};

export const DateSegment = (props: Readonly<DateSegmentProps>) => {
  return <AriaDateSegment {...props} />;
};

export const DateInput = (props: Readonly<DateInputProps>) => {
  return <AriaDateInput {...props} className='react-aria-DateInput inset' />;
};
