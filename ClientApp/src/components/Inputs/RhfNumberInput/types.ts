import type { ReactNode } from 'react';

import type { FormControlProps } from 'react-bootstrap';
import type { BsPrefixRefForwardingComponent } from 'react-bootstrap/esm/helpers';
import { NumericFormat, PatternFormat } from 'react-number-format';

export interface NumberInputProps {
  customInput?: BsPrefixRefForwardingComponent<'input', FormControlProps>;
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
  customInput?: BsPrefixRefForwardingComponent<'input', FormControlProps>;
  type?: string;
  className?: string;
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
  label?: string | undefined;
  name: string;
  inlineHelp?: ReactNode;
  disabled?: boolean | undefined;
  readonly?: boolean | undefined;
  id?: string | undefined;
  placeholder?: string | undefined;
  containerClassName?: string | undefined;
  className?: string | undefined;
  prepend?: string | undefined;
  /** A pattern such as `#### ### ###`, a function, or `checkPhoneFormat`. */
  format?: string | FormatInputValueFunction | undefined;
  maxLength?: number | undefined;
  thousandSeparator?: boolean | string | undefined;
  fixedDecimalScale?: boolean | undefined;
  decimalScale?: number | undefined;
  valueIsNumericString?: boolean | undefined;
  allowNegative?: boolean | undefined;
  supressFieldLevelMessages?: boolean | undefined;
  isSummary?: boolean | undefined;
}
