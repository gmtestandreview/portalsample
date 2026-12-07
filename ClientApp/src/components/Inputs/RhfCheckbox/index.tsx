import {
  CheckboxButton,
  CheckboxField,
  FieldError,
  Text,
} from 'react-aria-components';
import SummaryDisplay from '../../SummaryDisplay';
import { useRhfFieldA11y } from '../useRhfFieldA11y';
import type { RhfCheckboxProps } from './types';

/**
 * React Hook Form counterpart of `Checkbox`. It reads the form through
 * `useController`, so it must render inside a `FormProvider`. The field stores
 * a boolean; `onChange` is a side-effect hook run after the update.
 */
const RhfCheckbox = (props: Readonly<RhfCheckboxProps>) => {
  const {
    label,
    name,
    id,
    descriptor,
    disabled,
    isRequired,
    rules,
    inlineHelp,
    supressFieldLevelMessages,
    containerClassName = '', // default props
    className = '', // default props
    subFormField,
    isSummary,
    onChange,
  } = props;

  const {
    fieldValue,
    fieldRef,
    fieldName,
    onFieldChange,
    onFieldBlur,
    controlId,
    errorMessage,
  } = useRhfFieldA11y({
    name,
    id,
    inlineHelp,
    supressFieldLevelMessages,
    disabled,
    rules,
  });

  if (isSummary) {
    return (
      <SummaryDisplay
        label={label}
        id={controlId}
        as='span'
        value={fieldValue === true ? 'Yes' : 'No'}
      />
    );
  }

  return (
    <div
      className={`form-field-container ${containerClassName}`}
      tabIndex={-1}
      onFocus={(event) => {
        if (event.target === event.currentTarget) {
          event.currentTarget
            .querySelector<HTMLInputElement>('input[type="checkbox"]')
            ?.focus();
        }
      }}
    >
      <CheckboxField
        id={controlId}
        inputRef={fieldRef}
        name={fieldName}
        isSelected={fieldValue === true}
        isDisabled={disabled ?? false}
        isRequired={isRequired ?? false}
        isInvalid={!!errorMessage}
        validationBehavior='aria'
        onChange={(checked) => {
          onFieldChange(checked);
          onChange?.(checked);
        }}
        onBlur={onFieldBlur}
      >
        <CheckboxButton className={`checkbox ${className}`}>
          <i className='icon-tick' aria-hidden='true' />
          <span className='d-flex flex-column'>
            {label}
            {descriptor ? (
              <span className='checkbox-description d-block mt-2 fw-normal text-body'>
                {descriptor}
              </span>
            ) : null}
          </span>
        </CheckboxButton>
        {inlineHelp ? (
          <Text slot='description' className='contextual-help'>
            {inlineHelp}
          </Text>
        ) : null}
        <FieldError className='form-validation-message'>
          {errorMessage}
        </FieldError>
        {subFormField ? (
          <div className='subform-field-container'>
            <div className='checklist-line' />
            {subFormField}
          </div>
        ) : null}
      </CheckboxField>
    </div>
  );
};

export default RhfCheckbox;
