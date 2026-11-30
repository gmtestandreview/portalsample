import type { RhfRadioButtonGroupProps, RhfRadioOption } from './types';
import SummaryDisplay from '../../SummaryDisplay';
import { useRhfFieldA11y } from '../useRhfFieldA11y';
import type { RhfRules } from '../useRhfFieldA11y';
import RhfChoiceGroupLayout from '../RhfChoiceGroupLayout';

/**
 * React Hook Form counterpart of `RadioButtonGroup`. It reads the form through
 * `useController`, so it must render inside a `FormProvider`. `onChange` is a
 * side-effect hook (analytics, derived state); the field value is always
 * updated by the group itself, with the option's typed value.
 */
const RhfRadioButtonGroup = <T,>(
  props: Readonly<RhfRadioButtonGroupProps<T> & { rules?: RhfRules }>,
) => {
  const {
    displayHorizontally,
    inlineHelp,
    inlineHelpTitle,
    options,
    name,
    legend,
    id,
    onChange,
    disabled,
    isSummary,
    containerClassName = '', // default props
    className = '', // default props
    rules,
  } = props;

  const {
    fieldValue,
    fieldRef,
    fieldName,
    onFieldChange,
    onFieldBlur,
    controlId: baseId,
    helpId,
    validationMessageId,
    errorMessage,
    describedBy,
  } = useRhfFieldA11y({ name, id, inlineHelp, rules });

  if (isSummary) {
    if (!fieldValue) return null;
    const selectedOption = options.find(
      (option) => option.value === fieldValue,
    );
    return (
      <SummaryDisplay
        label={legend}
        value={selectedOption?.label ?? 'No details added'}
        id={baseId}
        as='span'
        containerClassName={containerClassName}
        className={className}
      />
    );
  }

  const renderOption = (option: RhfRadioOption<T>, index: number) => {
    const { descriptor, subFormField } = option;
    const subFieldId = `${option.id}-sub-field`;
    return (
      <div className='radio-button'>
        <input
          ref={index === 0 ? fieldRef : null}
          name={fieldName}
          type='radio'
          id={option.id}
          value={String(option.value)}
          checked={option.value === fieldValue}
          disabled={disabled ?? option.disabled}
          onChange={() => {
            onFieldChange(option.value);
            onChange?.(option.value);
          }}
          onBlur={onFieldBlur}
          aria-controls={subFormField ? subFieldId : undefined}
        />
        <label
          htmlFor={option.id}
          data-testid={option.id}
          className={`form-field ${descriptor ? 'flex-column' : ''}`}
        >
          {option.label}
          {descriptor ? (
            <>
              <br />{' '}
              <span className='d-block mt-3 fw-normal text-body'>
                {descriptor}
              </span>
            </>
          ) : null}
        </label>
        {subFormField ? (
          <div id={subFieldId} className='subform-field-container'>
            <div className='checklist-line' />
            {subFormField}
          </div>
        ) : null}
      </div>
    );
  };

  return (
    <RhfChoiceGroupLayout
      name={name}
      legend={legend}
      legendId={baseId}
      role='radiogroup'
      describedBy={describedBy}
      helpId={helpId}
      validationMessageId={validationMessageId}
      errorMessage={errorMessage}
      inlineHelp={inlineHelp}
      inlineHelpTitle={inlineHelpTitle}
      containerClassName={containerClassName}
      displayHorizontally={displayHorizontally}
      options={options}
      optionKey={(option) => option.id}
      renderOption={renderOption}
    />
  );
};

export default RhfRadioButtonGroup;
