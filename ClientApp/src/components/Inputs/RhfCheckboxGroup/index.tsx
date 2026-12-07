import type { Ref } from 'react';
import {
  CheckboxButton,
  CheckboxField,
  CheckboxGroup,
  FieldError,
  Label,
  Text,
} from 'react-aria-components';
import { useRhfFieldA11y } from '../useRhfFieldA11y';
import type { RhfCheckboxGroupProps, RhfCheckboxOption } from './types';
import Details from '../../forms/Details';

/** RHF checkbox group that keeps the option values in their original types. */
const RhfCheckboxGroup = <T,>(props: Readonly<RhfCheckboxGroupProps<T>>) => {
  const {
    displayHorizontally,
    inlineHelp,
    inlineHelpTitle,
    options,
    name,
    legend,
    id,
    onChange,
    isSummary,
    supressFieldLevelMessages,
    containerClassName = '',
    legendClassName = '',
    className = '',
  } = props;
  const field = useRhfFieldA11y({
    name,
    id,
    inlineHelp,
    supressFieldLevelMessages,
  });

  if (isSummary) {
    return null;
  }

  const selected: T[] = Array.isArray(field.fieldValue)
    ? (field.fieldValue as T[])
    : [];
  const selectedKeys = selected.map((value) => {
    const index = options.findIndex((option) => option.value === value);
    return options.at(index)?.id ?? `${field.controlId}-${index}`;
  });
  const firstEnabledIndex = options.findIndex((option) => !option.disabled);

  const updateSelection = (keys: string[]) => {
    const retained = selected.filter((value) => {
      const index = options.findIndex((option) => option.value === value);
      const key = options.at(index)?.id ?? `${field.controlId}-${index}`;
      return keys.includes(key);
    });
    const added = options.flatMap((option, index) => {
      const key = option.id ?? `${field.controlId}-${index}`;
      return keys.includes(key) && !selected.includes(option.value)
        ? [option.value]
        : [];
    });
    const next = [...retained, ...added];
    field.onFieldChange(next);
    onChange?.(next);
  };

  return (
    <div
      id={name}
      tabIndex={-1}
      onFocus={(event) => {
        if (event.target === event.currentTarget) {
          event.currentTarget
            .querySelector<HTMLInputElement>(
              'input[type="checkbox"]:not(:disabled)',
            )
            ?.focus();
        }
      }}
    >
      <CheckboxGroup
        className={`form-field-container ${containerClassName}`}
        value={selectedKeys}
        isInvalid={!!field.errorMessage}
        validationBehavior='aria'
        onChange={updateSelection}
      >
        <Label className={`nmi-form-label ${legendClassName}`}>{legend}</Label>
        {inlineHelp && !inlineHelpTitle ? (
          <Text slot='description' className='contextual-help'>
            {inlineHelp}
          </Text>
        ) : null}
        {inlineHelp && inlineHelpTitle ? (
          <Text
            slot='description'
            elementType='div'
            className='contextual-help'
          >
            <Details title={inlineHelpTitle} inlineHelp={inlineHelp} />
          </Text>
        ) : null}
        <div
          className={`checkbox-group ${displayHorizontally ? 'horizontal' : 'vertical'}`}
        >
          {options.map((option, index) =>
            renderOption(option, index, {
              firstEnabledIndex,
              fieldRef: field.fieldRef,
              className,
              controlId: field.controlId,
              onFieldBlur: field.onFieldBlur,
            }),
          )}
        </div>
        <FieldError className='form-validation-message'>
          {field.errorMessage}
        </FieldError>
      </CheckboxGroup>
    </div>
  );
};

const renderOption = <T,>(
  option: RhfCheckboxOption<T>,
  index: number,
  props: Readonly<{
    firstEnabledIndex: number;
    fieldRef: Ref<HTMLInputElement>;
    className: string;
    controlId: string;
    onFieldBlur: () => void;
  }>,
) => {
  const optionId = option.id ?? `${props.controlId}-${index}`;
  return (
    <CheckboxField
      key={optionId}
      id={optionId}
      value={optionId}
      inputRef={index === props.firstEnabledIndex ? props.fieldRef : null}
      isDisabled={option.disabled ?? false}
      onBlur={props.onFieldBlur}
      className={`checkbox ${props.className}`}
    >
      <CheckboxButton>
        <i className='icon-tick' aria-hidden='true' />
        <span className='d-flex flex-column'>{option.label}</span>
      </CheckboxButton>
      {option.descriptor ? (
        <Text slot='description' className='checkbox-description'>
          {option.descriptor}
        </Text>
      ) : null}
    </CheckboxField>
  );
};

export default RhfCheckboxGroup;
