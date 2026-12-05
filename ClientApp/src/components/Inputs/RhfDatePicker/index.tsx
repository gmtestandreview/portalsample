import SummaryDisplay from '../../SummaryDisplay';
import DatePickerField from './DatePickerField';
import type { DatePickerProps } from './types';
import { toCalendarLimit, toSummaryText } from './dateFieldValue';
import type { DateFieldValue } from './dateFieldValue';
import { useDraftCalendarDate } from './useDraftCalendarDate';
import { omitUndefined } from '../../../utils/omitUndefined';
import { useRhfFieldA11y } from '../useRhfFieldA11y';

/**
 * React Hook Form counterpart of `DatePicker`. It reads the form through
 * `useController`, so it must render inside a `FormProvider`. It stores a
 * `yyyy-MM-ddT00:00:00+00:00` string, or `null` while the date is cleared. Every
 * pick or completed entry is stored at once. A half-filled date is stored as its
 * visible text when focus leaves the field, so validation rejects it instead of
 * leaving a stale valid date. The field is touched when focus leaves the control.
 */
const RhfDatePicker = (datePickerProps: Readonly<DatePickerProps>) => {
  const {
    containerClassName,
    disabled,
    id,
    inlineHelp,
    isSummary,
    label,
    maxDate,
    minDate,
    name,
    readOnly,
  } = datePickerProps;

  const {
    fieldValue,
    fieldRef,
    onFieldChange,
    onFieldBlur,
    controlId,
    errorMessage,
  } = useRhfFieldA11y({ name, id, inlineHelp });
  const value = fieldValue as DateFieldValue;
  const { draft, changeDraft, storeIncomplete } = useDraftCalendarDate(
    value,
    onFieldChange,
  );

  if (isSummary) {
    return (
      <SummaryDisplay
        as='p'
        id={controlId}
        label={label}
        value={toSummaryText(value)}
      />
    );
  }

  return (
    <DatePickerField
      {...omitUndefined({
        containerClassName,
        errorMessage,
        inlineHelp,
        isDisabled: disabled,
        isReadOnly: readOnly,
        maxValue: toCalendarLimit(maxDate),
        minValue: toCalendarLimit(minDate),
      })}
      id={controlId}
      label={label}
      name={name}
      onBlur={onFieldBlur}
      onChange={changeDraft}
      onIncomplete={storeIncomplete}
      ref={fieldRef}
      value={draft}
    />
  );
};

export default RhfDatePicker;
