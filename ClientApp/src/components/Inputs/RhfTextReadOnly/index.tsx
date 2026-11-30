import Form from 'react-bootstrap/Form';
import type { ReactNode } from 'react';
import SummaryDisplay from '../../SummaryDisplay';
import Details from '../../forms/Details';
import { omitUndefined } from '../../../utils/omitUndefined';
import { useRhfFieldA11y } from '../useRhfFieldA11y';

export interface RhfTextReadOnlyProps {
  label: string;
  name: string;
  id?: string;
  type?: string;
  containerClassName?: string;
  className?: string;
  value?: string;
  as?: string;
  format?: string | ((inputValue: string) => string);
  mask?: string | string[];
  prefix?: string;
  suffix?: string;
  thousandSeparator?: boolean | string;
  valueIsNumericString?: boolean;
  allowNegative?: boolean;
  allowemptyformatting?: boolean;
  allowLeadingZeros?: boolean;
  renderText?: (formattedValue: string) => ReactNode;
  allowedDecimalSeparators?: string[];
  isSummary?: boolean;
  inlineHelpTitle?: string;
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
    helpId,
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
    <Form.Group
      className={`form-field-container ${containerClassName}`}
      controlId={controlId}
    >
      <Form.Label className={hasInlineHelp ? 'pb-0' : ''}>{label}</Form.Label>
      {hasInlineHelp && !hasInlineHelpTitle ? (
        <Form.Text as='p' id={helpId} className='contextual-help text-muted'>
          {inlineHelp}
        </Form.Text>
      ) : null}
      {hasInlineHelp && hasInlineHelpTitle ? (
        <Details
          {...omitUndefined({ id: helpId })}
          title={inlineHelpTitle}
          inlineHelp={inlineHelp}
        />
      ) : null}
      <Form.Control
        className={`form-field form-text-input-read ${className}`}
        type={type === '' ? 'text' : (type ?? 'text')}
        name={fieldName}
        ref={fieldRef}
        readOnly
        {...omitUndefined({ 'aria-describedby': helpId })}
        value={value === '' ? fieldValue : (value ?? fieldValue)}
      />
    </Form.Group>
  );
};

export default RhfTextReadOnly;
