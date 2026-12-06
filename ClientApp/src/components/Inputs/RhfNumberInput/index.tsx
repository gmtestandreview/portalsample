import { InputGroup } from 'react-bootstrap';
import {
  FieldError,
  Input,
  Label,
  Text,
  TextField,
} from 'react-aria-components';
import SummaryDisplay from '../../SummaryDisplay';
import { getPhoneNumberFormat } from './phoneFormat';
import { NumericFormatFixed, PatternFormatFixed } from './types';
import { omitUndefined } from '../../../utils/omitUndefined';
import { useRhfFieldA11y } from '../useRhfFieldA11y';
import type { RhfNumberInputProps } from './types';

const PHONE_FORMAT_KEYWORD = 'checkPhoneFormat';

/**
 * React Hook Form counterpart of `NumberInput`. It reads the form through
 * `useController`, so it must render inside a `FormProvider`. As in the legacy
 * component the field stores the displayed (formatted) text, for example
 * `0412 345 678` or `1,234.50`, and an empty box stores an empty string.
 * With a `format` the box is a pattern input (use `checkPhoneFormat` to pick an
 * Australian phone pattern from the typed digits); otherwise it is a numeric
 * input. Nothing is reformatted on blur.
 */
const RhfNumberInput = (props: Readonly<RhfNumberInputProps>) => {
  const {
    label,
    name,
    inlineHelp,
    disabled,
    readonly,
    id,
    placeholder,
    containerClassName = '', // default props
    className = '', // default props
    prepend,
    format,
    maxLength,
    thousandSeparator,
    fixedDecimalScale,
    decimalScale,
    valueIsNumericString,
    allowNegative,
    supressFieldLevelMessages,
    isSummary,
  } = props;

  const {
    fieldValue: controlledValue,
    fieldRef,
    fieldName,
    onFieldChange,
    onFieldBlur,
    controlId,
    errorMessage,
  } = useRhfFieldA11y({ name, id, inlineHelp, supressFieldLevelMessages });

  const fieldValue =
    typeof controlledValue === 'string' || typeof controlledValue === 'number'
      ? String(controlledValue)
      : '';

  const resolvedFormat =
    format === PHONE_FORMAT_KEYWORD ? getPhoneNumberFormat(fieldValue) : format;

  if (isSummary) {
    return (
      <SummaryDisplay
        label={label}
        value={fieldValue}
        id={controlId}
        format={resolvedFormat}
        prefix={prepend}
        thousandSeparator={thousandSeparator}
        valueIsNumericString={valueIsNumericString}
        allowNegative={allowNegative}
        allowLeadingZeros={false}
      />
    );
  }

  const controlProps = {
    customInput: Input,
    type: 'text',
    id: controlId,
    className: `form-field form-text-input mb-0 ${className}`,
    name: fieldName,
    getInputRef: fieldRef,
    onBlur: onFieldBlur,
    onChange: (event: { target: { value: string } }) => {
      onFieldChange(event.target.value);
    },
    value: fieldValue,
    displayType: 'input' as const,
    ...omitUndefined({
      disabled,
      readOnly: readonly,
      placeholder,
      maxLength,
      valueIsNumericString,
    }),
  };

  const renderControl = () =>
    format ? (
      <PatternFormatFixed
        {...controlProps}
        {...omitUndefined({ format: resolvedFormat })}
      />
    ) : (
      <NumericFormatFixed
        {...controlProps}
        {...omitUndefined({
          thousandSeparator,
          fixedDecimalScale,
          allowNegative,
          decimalScale,
        })}
        allowLeadingZeros={false}
      />
    );

  return (
    <TextField
      className={`form-field-container ${containerClassName}`}
      {...omitUndefined({ isDisabled: disabled, isReadOnly: readonly })}
      isInvalid={!!errorMessage}
      validationBehavior='aria'
    >
      <Label className='nmi-form-label'>{label}</Label>
      {inlineHelp ? (
        <Text slot='description' className='contextual-help'>
          {inlineHelp}
        </Text>
      ) : null}
      {prepend ? (
        <InputGroup>
          <InputGroup.Text id={`input-prepend-${controlId}`}>
            {prepend}
          </InputGroup.Text>
          {renderControl()}
        </InputGroup>
      ) : (
        renderControl()
      )}
      <FieldError className='form-validation-message'>
        {errorMessage}
      </FieldError>
    </TextField>
  );
};

export default RhfNumberInput;
