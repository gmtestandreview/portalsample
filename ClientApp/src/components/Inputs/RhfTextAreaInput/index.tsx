import {
  FieldError,
  Label,
  Text,
  TextArea,
  TextField,
} from 'react-aria-components';
import SummaryDisplay from '../../SummaryDisplay';
import { useRhfFieldA11y } from '../useRhfFieldA11y';
import type { RhfTextAreaInputProps } from './types';
import { removeSupplementaryPlaneCharacters } from '../../../utils/removeSupplementaryPlaneCharacters';
import { omitUndefined } from '../../../utils/omitUndefined';

const DEFAULT_ROWS = 3;
/**
 * React Hook Form counterpart of `TextAreaInput`. It reads the form through
 * `useController`, so it must render inside a `FormProvider`. Typed text has
 * supplementary-plane characters stripped; surrounding whitespace is trimmed
 * when the field loses focus (a nullish value becomes an empty string, as in
 * the legacy component). `maxCharacters` shows a live counter of trimmed
 * length and does not block typing.
 */
const RhfTextAreaInput = (props: Readonly<RhfTextAreaInputProps>) => {
  const {
    label,
    name,
    inlineHelp,
    disabled,
    id,
    rows,
    placeholder,
    maxCharacters,
    containerClassName = '', // default props
    className = '', // default props
    supressFieldLevelMessages,
    isSummary,
  } = props;

  const {
    fieldValue,
    fieldRef,
    fieldName,
    onFieldChange,
    onFieldBlur,
    controlId,
    errorMessage,
  } = useRhfFieldA11y({ name, id, inlineHelp, supressFieldLevelMessages });
  const textValue = typeof fieldValue === 'string' ? fieldValue : '';

  if (isSummary) {
    return (
      <SummaryDisplay
        label={label}
        as='p'
        className='pre-wrap'
        value={textValue}
        id={controlId}
      />
    );
  }

  const handleBlur = () => {
    const trimmed = typeof fieldValue === 'string' ? fieldValue.trim() : '';
    if (trimmed !== fieldValue) {
      onFieldChange(trimmed);
    }
    onFieldBlur();
  };

  const showCounter = !!maxCharacters && maxCharacters > 0;
  const usedCharacters =
    typeof fieldValue === 'string' ? fieldValue.trim().length : 0;
  const counterText = showCounter
    ? `${usedCharacters} of ${maxCharacters} characters used`
    : '';
  const hasExceededMaximum = showCounter && usedCharacters > maxCharacters;

  return (
    <TextField
      className={`form-field-container ${containerClassName}`}
      {...omitUndefined({ isDisabled: disabled })}
      isInvalid={!!errorMessage}
      validationBehavior='aria'
    >
      {label ? <Label className='nmi-form-label'>{label}</Label> : null}
      {inlineHelp ? (
        <Text slot='description' className='contextual-help'>
          {inlineHelp}
        </Text>
      ) : null}
      <TextArea
        id={controlId}
        className={`nmi-form-control form-field form-text-area ${className}`}
        rows={rows ?? DEFAULT_ROWS}
        name={fieldName}
        ref={fieldRef}
        placeholder={placeholder}
        value={textValue}
        onBlur={handleBlur}
        onChange={(event) => {
          onFieldChange(removeSupplementaryPlaneCharacters(event.target.value));
        }}
      />
      {showCounter && (
        <div
          className={`text-end ${hasExceededMaximum ? 'counterLabelExceedsMax' : 'counterLabelWithinMax'}`}
        >
          <span className='small'>{counterText}</span>
        </div>
      )}
      <FieldError className='form-validation-message'>
        {errorMessage}
        {hasExceededMaximum ? (
          <span className='visually-hidden'>, {counterText}</span>
        ) : null}
      </FieldError>
    </TextField>
  );
};

export default RhfTextAreaInput;
