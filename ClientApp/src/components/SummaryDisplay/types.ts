import type { ReactNode } from 'react';

export type SummaryFormatInputValueFunction = (inputValue: string) => string;

export interface SummaryDisplayProps {
  /** Optional label rendered above the summary value. */
  label?: ReactNode;
  /** Value to display; an empty or missing value renders a dash and hidden “No details added” text. */
  value?: string | undefined;
  /** Accepted for compatibility but not applied to the rendered markup. */
  id?: string | undefined;
  /** Optional supplemental content rendered below the value. */
  descriptor?: ReactNode;
  /** Chooses the value rendering mode: `span` by default, `p`, `number`, or `custom`. Other values render no value content. */
  as?: string | undefined;
  /** Content rendered as the value when `as` is `custom` and `value` is non-empty. */
  bodyText?: ReactNode;
  /** Additional class name appended to the outer value container. */
  containerClassName?: string | undefined;
  /** Additional class name applied to the rendered value. */
  className?: string | undefined;
  /** Applies a number-format pattern or formatter function to a non-empty value. */
  format?: string | SummaryFormatInputValueFunction | undefined;
  /** Mask used for unfilled positions when `format` is a pattern string. */
  mask?: string | string[] | undefined;
  /** Accepted for compatibility but not used by this component. */
  prepend?: string | undefined;
  /** Accepted for compatibility but not used by this component. */
  append?: string | undefined;
  /** Text placed before a formatted value by the number formatter. */
  prefix?: string | undefined;
  /** Text placed after a formatted value by the number formatter. */
  suffix?: string | undefined;
  /** Accepted for compatibility but not passed to the number formatter. */
  thousandSeparator?: boolean | string | undefined;
  /** Tells the number formatter to parse `value` as a numeric string. */
  valueIsNumericString?: boolean | undefined;
  /** Accepted for compatibility but not passed to the number formatter. */
  allowNegative?: boolean | undefined;
  /** Legacy lowercase option passed through unchanged; it does not set the formatter's `allowEmptyFormatting` option. */
  allowemptyformatting?: boolean | undefined;
  /** Accepted for compatibility but not passed to the number formatter. */
  allowLeadingZeros?: boolean | undefined;
  /** Optional number formatter callback for rendering the formatted value as text. */
  renderText?: ((...args: any[]) => ReactNode) | undefined;
  /** Accepted for compatibility but not passed to the number formatter. */
  allowedDecimalSeparators?: string[] | undefined;
  [key: string]: unknown;
}
