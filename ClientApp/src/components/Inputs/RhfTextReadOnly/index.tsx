import type { ReactNode } from 'react';
import { Input, Label, Text, TextField } from 'react-aria-components';
import SummaryDisplay from '../../SummaryDisplay';
import Details from '../../forms/Details';
import { useRhfFieldA11y } from '../useRhfFieldA11y';

export interface RhfTextReadOnlyProps {
  /** Visible label shown beside the read-only value. */
  label: string;
  /** React Hook Form name used to read this field's value. */
  name: string;
  /** Overrides the generated input id. */
  id?: string;
  /** HTML input type used outside summary mode; defaults to `text`. */
  type?: string;
  /** Additional class name applied to the field or summary container. */
  containerClassName?: string;
  /** Additional class name applied to the input or formatted summary value. */
  className?: string;
  /** Overrides the React Hook Form value in input mode; an empty string uses the field value. */
  value?: string;
  /** Element type passed to the summary renderer; defaults to `span`. */
  as?: string;
  /** Pattern or formatter passed to the summary renderer. */
  format?: string | ((inputValue: string) => string);
  /** Placeholder character or characters for unfilled positions in the summary pattern. */
  mask?: string | string[];
  /** Text placed before the formatted summary value. */
  prefix?: string;
  /** Text placed after the formatted summary value. */
  suffix?: string;
  /** Numeric-only option; the pattern formatter used by this component does not apply grouping separators. */
  thousandSeparator?: boolean | string;
  /** Indicates that the summary value is supplied as a numeric string. */
  valueIsNumericString?: boolean;
  /** Numeric-only option; it does not affect this component's pattern-formatted summary. */
  allowNegative?: boolean;
  /** This lowercase prop does not set the formatter's `allowEmptyFormatting` option. */
  allowemptyformatting?: boolean;
  /** Numeric-only option; it does not affect this component's pattern-formatted summary. */
  allowLeadingZeros?: boolean;
  /** Renders the formatted summary value as React content. */
  renderText?: (formattedValue: string) => ReactNode;
  /** Numeric-input option; it has no effect on this read-only summary control. */
  allowedDecimalSeparators?: string[];
  /** Shows a formatted summary instead of the read-only input. */
  isSummary?: boolean;
  /** Expandable heading shown with `inlineHelp`. */
  inlineHelpTitle?: string;
  /** Contextual help content displayed with the read-only field. */
  inlineHelp?: string | ReactNode;
}

/** Read-only React Hook Form field with formatted summary display support. */
const RhfTextReadOnly = (props: Readonly<RhfTextReadOnlyProps>) => {
  const {
    label,
    name,
    id,
    type,
    containerClassName = '',
    className = '',
    value,
    as = 'span',
    format = '',
    mask,
    prefix,
    suffix,
    thousandSeparator,
    valueIsNumericString,
    allowNegative,
    allowemptyformatting,
    allowLeadingZeros,
    renderText,
    allowedDecimalSeparators,
    isSummary,
    inlineHelp,
    inlineHelpTitle,
  } = props;

  const {
    fieldName,
    fieldValue: controlledValue,
    fieldRef,
    controlId,
  } = useRhfFieldA11y({ name, id, inlineHelp });

  const fieldValue =
    typeof controlledValue === 'string' || typeof controlledValue === 'number'
      ? String(controlledValue)
      : '';

  if (isSummary) {
    return (
      <SummaryDisplay
        label={label}
        value={fieldValue}
        as={as}
        id={controlId}
        format={format}
        mask={mask}
        prefix={prefix}
        suffix={suffix}
        thousandSeparator={thousandSeparator}
        valueIsNumericString={valueIsNumericString}
        allowNegative={allowNegative}
        allowemptyformatting={allowemptyformatting}
        allowLeadingZeros={allowLeadingZeros}
        renderText={renderText}
        allowedDecimalSeparators={allowedDecimalSeparators}
      />
    );
  }

  const hasInlineHelp = Boolean(inlineHelp);
  const hasInlineHelpTitle = Boolean(inlineHelpTitle);

  return (
    <TextField
      className={`form-field-container ${containerClassName}`}
      isReadOnly
      validationBehavior='aria'
    >
      <Label className={`nmi-form-label ${hasInlineHelp ? 'pb-0' : ''}`}>
        {label}
      </Label>
      {hasInlineHelp && !hasInlineHelpTitle ? (
        <Text slot='description' className='contextual-help text-muted'>
          {inlineHelp}
        </Text>
      ) : null}
      {hasInlineHelp && hasInlineHelpTitle ? (
        <Text slot='description' elementType='div' className='contextual-help'>
          <Details title={inlineHelpTitle} inlineHelp={inlineHelp} />
        </Text>
      ) : null}
      <Input
        id={controlId}
        className={`form-field form-text-input-read ${className}`}
        type={type === '' ? 'text' : (type ?? 'text')}
        name={fieldName}
        ref={fieldRef}
        value={value === '' ? fieldValue : (value ?? fieldValue)}
      />
    </TextField>
  );
};

export default RhfTextReadOnly;
