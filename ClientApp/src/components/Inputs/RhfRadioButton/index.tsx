import {
  RadioButton as AriaRadioButton,
  RadioField,
  RadioGroup,
  Text,
} from 'react-aria-components';
import { useRhfFieldA11y } from '../useRhfFieldA11y';
import type { RhfRadioButtonProps } from './types';

/** RHF radio option for use when a separate group owns the field presentation. */
const RhfRadioButton = <T,>(props: Readonly<RhfRadioButtonProps<T>>) => {
  const {
    label,
    value,
    descriptor,
    disabled,
    id,
    name,
    subFormField,
    onChange,
  } = props;
  const field = useRhfFieldA11y({ name, disabled });
  const selected = field.fieldValue === value;
  const isDisabled = disabled ?? false;

  return (
    <RadioGroup
      aria-label={label}
      className='radio-button-single'
      value={selected ? 'selected' : null}
      isDisabled={isDisabled}
      validationBehavior='aria'
      onBlur={field.onFieldBlur}
      onChange={(key) => {
        if (key !== 'selected') return;
        field.onFieldChange(value);
        onChange?.(value);
      }}
    >
      <RadioField
        id={id}
        inputRef={field.fieldRef}
        value='selected'
        isDisabled={isDisabled}
        className='radio-button'
      >
        <AriaRadioButton
          aria-controls={subFormField ? `${id}-sub-field` : undefined}
          data-testid={id}
        >
          <span className='d-flex flex-column'>
            {label}
            {descriptor ? (
              <Text slot='description' className='radio-description'>
                {descriptor}
              </Text>
            ) : null}
          </span>
        </AriaRadioButton>
        {subFormField ? (
          <div id={`${id}-sub-field`} className='subform-field-container'>
            <div className='checklist-line' />
            {subFormField}
          </div>
        ) : null}
      </RadioField>
    </RadioGroup>
  );
};

export default RhfRadioButton;
