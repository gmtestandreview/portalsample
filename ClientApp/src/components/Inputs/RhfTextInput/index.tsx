import {
  FieldError,
  Input,
  Label,
  Text,
  TextField,
} from 'react-aria-components';
import SummaryDisplay from '../../SummaryDisplay';
import { useRhfFieldA11y } from '../useRhfFieldA11y';
import type { RhfTextInputProps } from './types';
import Details from '../../forms/Details';
import { omitUndefined } from '../../../utils/omitUndefined';

/**
 * React Hook Form counterpart of `TextInput`. It reads the form through
 * `useController`, so it must render inside a `FormProvider`. The field stores
 * the typed text; surrounding whitespace is trimmed when the field loses focus.
 * `onChange` and `onBlur` are side-effect hooks run alongside the field update.
 */
const RhfTextInput = (props: Readonly<RhfTextInputProps>) => {
  const {
    label,
    name,
    inlineHelp,
    inlineHelpTitle,
    disabled,
    readonly,
    id,
    autoComplete,
    placeholder,
    containerClassName = '', // default props
    className = '', // default props
    isSummary,
    onChange,
    onBlur,
    supressFieldLevelMessages,
  } = props;

  const {
    fieldName,
    fieldValue: controlledValue,
    fieldRef,
    onFieldChange,
    onFieldBlur,
    controlId,
    errorMessage,
  } = useRhfFieldA11y({ name, id, inlineHelp, supressFieldLevelMessages });

  const fieldValue = typeof controlledValue === 'string' ? controlledValue : '';
  if (isSummary) {
    return (
      <SummaryDisplay label={label} value={fieldValue} as='p' id={controlId} />
    );
  }

  const handleBlur = () => {
    onBlur?.();
    if (typeof controlledValue === 'string') {
      const trimmed = controlledValue.trim();
      if (trimmed !== controlledValue) {
        onFieldChange(trimmed);
      }
    }
    onFieldBlur();
  };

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
          {inlineHelpTitle ? (
            <Details title={inlineHelpTitle} inlineHelp={inlineHelp} />
          ) : (
            inlineHelp
          )}
        </Text>
      ) : null}
      <Input
        id={controlId}
        className={`nmi-form-control form-field form-text-input ${className}`}
        type='text'
        name={fieldName}
        ref={fieldRef}
        {...omitUndefined({ autoComplete, placeholder })}
        value={fieldValue}
        onBlur={handleBlur}
        onChange={(event) => {
          onFieldChange(event.target.value);
          onChange?.(event.target.value);
        }}
      />
      <FieldError className='form-validation-message'>
        {errorMessage}
      </FieldError>
    </TextField>
  );
};

export default RhfTextInput;
