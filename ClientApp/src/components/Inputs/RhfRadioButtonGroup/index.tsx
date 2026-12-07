import type { Ref } from 'react';
import {
  FieldError,
  Label,
  RadioButton,
  RadioField,
  RadioGroup,
  Text,
} from 'react-aria-components';
import Details from '../../forms/Details';
import SummaryDisplay from '../../SummaryDisplay';
import { useRhfFieldA11y } from '../useRhfFieldA11y';
import type { RhfRadioButtonGroupProps, RhfRadioOption } from './types';

const RhfRadioButtonGroup = <T,>(
  props: Readonly<RhfRadioButtonGroupProps<T>>,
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
    rules,
    disabled,
    isSummary,
    containerClassName = '',
    className = '',
  } = props;
  const field = useRhfFieldA11y({ name, id, inlineHelp, disabled, rules });
  const selectedIndex = options.findIndex(
    (option) => option.value === field.fieldValue,
  );
  const selectedKey = selectedIndex < 0 ? null : `option-${selectedIndex}`;

  if (isSummary) {
    const selected = selectedIndex < 0 ? undefined : options.at(selectedIndex);
    if (
      selectedIndex < 0 &&
      (field.fieldValue === null ||
        field.fieldValue === undefined ||
        field.fieldValue === '')
    ) {
      return null;
    }
    return (
      <SummaryDisplay
        label={legend}
        value={selected?.label ?? 'No details added'}
        className={props.className}
      />
    );
  }

  const firstEnabledIndex = options.findIndex(
    (option) => !(disabled ?? option.disabled),
  );

  return (
    <div
      id={name}
      tabIndex={-1}
      onFocus={(event) => {
        if (event.target === event.currentTarget) {
          event.currentTarget
            .querySelector<HTMLInputElement>(
              'input[type="radio"]:not(:disabled)',
            )
            ?.focus();
        }
      }}
    >
      <RadioGroup
        className={`form-field-container ${containerClassName}`}
        value={selectedKey}
        isDisabled={disabled ?? false}
        isInvalid={!!field.errorMessage}
        validationBehavior='aria'
        onBlur={field.onFieldBlur}
        onChange={(key) => {
          if (!key.startsWith('option-')) return;
          const index = Number(key.slice('option-'.length));
          if (!Number.isInteger(index) || index < 0) return;
          const option = options.at(index);
          if (!option) return;
          field.onFieldChange(option.value);
          onChange?.(option.value);
        }}
      >
        <Label className='nmi-form-label'>{legend}</Label>
        {inlineHelp ? (
          <Text slot='description' className='contextual-help'>
            {inlineHelpTitle ? (
              <Details title={inlineHelpTitle} inlineHelp={inlineHelp} />
            ) : (
              inlineHelp
            )}
          </Text>
        ) : null}
        <div
          className={`radio-group ${displayHorizontally ? 'horizontal' : 'vertical'}`}
        >
          {options.map((option, index) =>
            renderOption(option, index, {
              fieldRef: field.fieldRef,
              firstEnabledIndex,
              disabled: disabled ?? option.disabled ?? false,
              className,
              onFieldBlur: field.onFieldBlur,
            }),
          )}
        </div>
        <FieldError className='form-validation-message'>
          {field.errorMessage}
        </FieldError>
      </RadioGroup>
    </div>
  );
};

const renderOption = <T,>(
  option: RhfRadioOption<T>,
  index: number,
  props: Readonly<{
    fieldRef: Ref<HTMLInputElement>;
    firstEnabledIndex: number;
    disabled: boolean;
    className: string;
    onFieldBlur: () => void;
  }>,
) => (
  <RadioField
    key={option.id}
    id={option.id}
    value={`option-${index}`}
    inputRef={index === props.firstEnabledIndex ? props.fieldRef : null}
    isDisabled={props.disabled}
    onBlur={props.onFieldBlur}
    aria-controls={option.subFormField ? `${option.id}-sub-field` : undefined}
    className={`radio-button ${props.className}`}
  >
    <RadioButton>
      <span className='nmi-flex-column'>
        {option.label}
        {option.descriptor ? (
          <span className='radio-description'>{option.descriptor}</span>
        ) : null}
      </span>
    </RadioButton>
    {option.subFormField ? (
      <div id={`${option.id}-sub-field`} className='subform-field-container'>
        <div className='checklist-line' />
        {option.subFormField}
      </div>
    ) : null}
  </RadioField>
);

export default RhfRadioButtonGroup;
