import type {
  ChangeEventHandler,
  ElementType,
  FocusEventHandler,
  ReactNode,
} from 'react';
import { NumericFormat, PatternFormat } from 'react-number-format';

interface NumericFormatCustomInputProps {
  'aria-describedby'?: string;
  'aria-invalid'?: boolean;
  autoComplete?: string;
  className?: string;
  disabled?: boolean;
  id?: string;
  isInvalid?: boolean;
  maxLength?: number;
  name?: string;
  onBlur?: FocusEventHandler<HTMLInputElement>;
  onChange?: ChangeEventHandler<HTMLInputElement>;
  placeholder?: string;
  readOnly?: boolean;
  role?: string;
  type?: string;
  value?: string | number | string[];
}

type NumericFormatCustomInput = ElementType<NumericFormatCustomInputProps>;

export interface NumberInputProps {
  customInput?: NumericFormatCustomInput;
  label?: string;
  name: string;
  inlineHelp?: string | ReactNode;
  disabled?: boolean;
  readonly?: boolean;
  id?: string;
  type?: string;
  autoComplete?: string;
  placeholder?: string;
  containerClassName?: string;
  className?: string;
  prepend?: string;
  append?: string;
  isValid?: boolean;
  isInvalid?: boolean;
  as?: string;
  displayType?: 'input' | 'text';
  format?: string | FormatInputValueFunction;
  mask?: string | string[];
  readOnly?: boolean;
  minLength?: number;
  maxLength?: number;
  prefix?: string;
  suffix?: string;
  thousandSeparator?: boolean | string;
  fixedDecimalScale?: boolean;
  valueIsNumericString?: boolean;
  allowNegative?: boolean;
  allowemptyformatting?: boolean;
  allowLeadingZeros?: boolean;
  renderText?: (formattedValue: string) => React.ReactNode;
  allowedDecimalSeparators?: string[];
  decimalScale?: number;
  isSummary?: boolean | undefined;
  defaultValue?: number | null;
  role?: string;
  children?: React.ReactNode;
}

export type FormatInputValueFunction = (inputValue: string) => string;

export interface INumericFormatProps {
  customInput?: NumericFormatCustomInput;
  type?: string;
  className?: string;
  id?: string;
  isInvalid?: boolean;
  disabled?: boolean;
  readOnly?: boolean;
  value: unknown;
  autoComplete?: string;
  placeholder?: string;
  displayType?: 'input' | 'text';
  format?: string | FormatInputValueFunction;
  mask?: string | string[];
  minLength?: number;
  maxLength?: number;
  prefix?: string;
  suffix?: string;
  thousandSeparator?: string | boolean;
  fixedDecimalScale?: boolean;
  valueIsNumericString?: boolean;
  allowNegative?: boolean;
  allowemptyformatting?: boolean;
  allowLeadingZeros?: boolean;
  renderText?: (formattedValue: string) => ReactNode;
  allowedDecimalSeparators?: string[];
  decimalScale?: number;
  getInputRef?: React.Ref<HTMLInputElement>;
  role?: string;
  children?: React.ReactNode;
}

// This is a hacked change to NumericFormat due to React 18.
// See https://stackoverflow.com/questions/71791347/npm-package-cannot-be-used-as-a-jsx-component-type-errors
export const NumericFormatFixed =
  NumericFormat as unknown as React.FC<INumericFormatProps>;

export const PatternFormatFixed =
  PatternFormat as unknown as React.FC<INumericFormatProps>;

/**
 * Props for the React Hook Form formatted number / phone box. Only what the
 * first RHF consumers use (acceptQuote delivery and return, ContactDetails)
 * is supported. These legacy `NumberInput` props are deferred to their first
 * RHF consumer: `type` (only changes behaviour for 'date'), `autoComplete`,
 * `append`, `as`, `displayType`, `mask`, `minLength`, `prefix`, `suffix`,
 * `allowemptyformatting`, `allowLeadingZeros`, `renderText`,
 * `allowedDecimalSeparators`, and `defaultValue`.
 */
export interface RhfNumberInputProps {
  /** Visible label for the field and its summary value. */
  label?: string | undefined;
  /** React Hook Form name used to read and update this field's value. */
  name: string;
  /** Contextual help content displayed with the field. */
  inlineHelp?: ReactNode;
  /** Prevents the user from editing the input. */
  disabled?: boolean | undefined;
  /** Renders the input as read-only while keeping its value in the form. */
  readonly?: boolean | undefined;
  /** Overrides the generated input id. */
  id?: string | undefined;
  /** Placeholder text shown while the field is empty. */
  placeholder?: string | undefined;
  /** Additional class name applied to the field container. */
  containerClassName?: string | undefined;
  /** Additional class name applied to the formatted input. */
  className?: string | undefined;
  /** Text displayed before the input and before the value in summary mode. */
  prepend?: string | undefined;
  /** A pattern such as `#### ### ###`, a function, or `checkPhoneFormat`. */
  format?: string | FormatInputValueFunction | undefined;
  /** Maximum input length, including any formatting characters. */
  maxLength?: number | undefined;
  /** Groups digits with commas when `true` or with the supplied separator. */
  thousandSeparator?: boolean | string | undefined;
  /** Pads the formatted value with zeros to the configured `decimalScale`. */
  fixedDecimalScale?: boolean | undefined;
  /** Maximum number of digits displayed after the decimal separator. */
  decimalScale?: number | undefined;
  /** Treats the form value as a numeric string when parsing it for formatting. */
  valueIsNumericString?: boolean | undefined;
  /** Allows negative values in numeric input mode. */
  allowNegative?: boolean | undefined;
  /** Hides the field-level validation message. */
  supressFieldLevelMessages?: boolean | undefined;
  /** Replaces the input with a summary display of the current value. */
  isSummary?: boolean | undefined;
}
