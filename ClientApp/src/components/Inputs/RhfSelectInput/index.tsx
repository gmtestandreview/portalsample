import {
  Button,
  FieldError,
  Input,
  Label,
  ListBox,
  ListBoxItem,
  Popover,
  Select,
  SelectValue,
  Text,
  TextField,
} from 'react-aria-components';
import SummaryDisplay from '../../SummaryDisplay';
import type { RhfSelectInputProps } from './types';
import { useRhfFieldA11y } from '../useRhfFieldA11y';

type SelectOptions<T extends string | number> =
  RhfSelectInputProps<T>['options'];

type FieldState = ReturnType<typeof useRhfFieldA11y>;
const BLANK_OPTION_KEY = '__rhf-blank-option__';
const optionKeyFor = (value: string | number) =>
  `option-${typeof value}-${String(value)}`;

const displayTextFor = (
  options: SelectOptions<string | number>,
  value: unknown,
) => options?.find((option) => option.value === value)?.displayText;

const isBlank = (value: unknown) =>
  value === undefined || value === null || value === '';

const toControlValue = (value: unknown) =>
  typeof value === 'string' || typeof value === 'number' ? value : '';

const SummaryView = <T extends string | number>({
  label,
  options,
  field,
}: Readonly<{
  label: RhfSelectInputProps<T>['label'];
  options: SelectOptions<T>;
  field: FieldState;
}>) =>
  isBlank(field.fieldValue) ? null : (
    <SummaryDisplay
      label={label}
      id={field.controlId}
      as='p'
      value={displayTextFor(options, field.fieldValue) ?? ''}
    />
  );

const ReadOnlyView = <T extends string | number>({
  label,
  inlineHelp,
  options,
  field,
}: Readonly<{
  label: RhfSelectInputProps<T>['label'];
  inlineHelp: RhfSelectInputProps['inlineHelp'];
  options: SelectOptions<T>;
  field: FieldState;
}>) => {
  const selectedText = displayTextFor(options, field.fieldValue) ?? '';
  return (
    <TextField className='form-field-container' isReadOnly>
      <Label className='nmi-form-label'>{label}</Label>
      {inlineHelp ? (
        <Text slot='description' className='contextual-help'>
          {inlineHelp}
        </Text>
      ) : null}
      <Input
        id={field.controlId}
        className='nmi-form-control form-field form-text-input-read'
        name={field.fieldName}
        readOnly
        value={
          selectedText === ''
            ? String(toControlValue(field.fieldValue))
            : selectedText
        }
      />
    </TextField>
  );
};

const SelectView = <T extends string | number>({
  props,
  field,
}: Readonly<{ props: RhfSelectInputProps<T>; field: FieldState }>) => {
  const {
    label,
    inlineHelp,
    options,
    defaultValue = '', // default props
    defaultDisplayText,
    className = '', // default props
    disabled,
    onChange,
    addBlank,
  } = props;
  const { errorMessage } = field;

  const onSelectChange = (key: string) => {
    let nextValue: T | '' = defaultValue;
    if (key !== BLANK_OPTION_KEY) {
      const selected = options?.find(
        (option) => optionKeyFor(option.value) === key,
      );
      nextValue = selected?.value ?? defaultValue;
    }
    field.onFieldChange(nextValue);
    onChange?.(nextValue);
  };

  const selectedOption = options?.find(
    (option) => option.value === field.fieldValue,
  );
  let selectedKey: string | null = null;
  if (selectedOption) {
    selectedKey = optionKeyFor(selectedOption.value);
  } else if (addBlank) {
    selectedKey = BLANK_OPTION_KEY;
  }
  const blankLabel = defaultDisplayText ?? 'Please select';
  const selectedValue =
    isBlank(field.fieldValue) && addBlank ? BLANK_OPTION_KEY : selectedKey;

  return (
    <Select
      className='form-field-container'
      name={field.fieldName}
      value={selectedValue}
      placeholder={addBlank ? blankLabel : ''}
      isDisabled={disabled ?? false}
      isInvalid={!!errorMessage}
      validationBehavior='aria'
      onBlur={field.onFieldBlur}
      onChange={(key) => {
        onSelectChange(String(key ?? ''));
      }}
    >
      <Label className='nmi-form-label'>{label}</Label>
      {inlineHelp ? (
        <Text slot='description' className='contextual-help'>
          {inlineHelp}
        </Text>
      ) : null}
      <Button
        id={field.controlId}
        className={`nmi-form-control form-field form-select ${className}`}
        ref={field.fieldRef}
      >
        <SelectValue className='form-select-value'>
          {({ isPlaceholder, selectedText }) => {
            if (isPlaceholder) return addBlank ? blankLabel : '';
            return selectedText;
          }}
        </SelectValue>
        <span className='select-chevron' aria-hidden='true'>
          ⌄
        </span>
      </Button>
      <FieldError className='form-validation-message'>
        {errorMessage}
      </FieldError>
      <Popover>
        <ListBox>
          {addBlank ? (
            <ListBoxItem id={BLANK_OPTION_KEY} textValue={blankLabel}>
              {blankLabel}
            </ListBoxItem>
          ) : null}
          {options?.map((option) => {
            if (option.hidden) return null;
            return (
              <ListBoxItem
                key={optionKeyFor(option.value)}
                id={optionKeyFor(option.value)}
                textValue={option.displayText}
                isDisabled={option.disabled ?? false}
                {...(option.className ? { className: option.className } : {})}
              >
                {option.displayText}
              </ListBoxItem>
            );
          })}
        </ListBox>
      </Popover>
    </Select>
  );
};

/**
 * React Hook Form counterpart of `SelectInput`. It reads the form through
 * `useController`, so it must render inside a `FormProvider`. The field stores
 * the chosen option's typed value (or the blank option's value), not the event
 * string; `onChange` is a side-effect hook run after the update.
 */
const RhfSelectInput = <T extends string | number = string>(
  props: Readonly<RhfSelectInputProps<T>>,
) => {
  const { label, inlineHelp, options, name, id, isSummary, readOnly } = props;
  const field = useRhfFieldA11y({ name, id, inlineHelp });

  if (isSummary) {
    return <SummaryView label={label} options={options} field={field} />;
  }
  if (readOnly === true) {
    return (
      <ReadOnlyView
        label={label}
        inlineHelp={inlineHelp}
        options={options}
        field={field}
      />
    );
  }
  return <SelectView props={props} field={field} />;
};

export default RhfSelectInput;
