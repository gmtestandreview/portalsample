import { getLocalTimeZone, today } from '@internationalized/date';
import type { CalendarDate } from '@internationalized/date';
import { use } from 'react';
import type { FocusEvent, KeyboardEvent, ReactNode, Ref } from 'react';
import { CalendarHeading } from 'react-aria-components/Calendar';
import { Dialog } from 'react-aria-components/Dialog';
import { I18nProvider } from 'react-aria-components/I18nProvider';
import {
  Button,
  Calendar,
  CalendarCell,
  CalendarGrid,
  DateInput,
  DatePicker,
  DatePickerStateContext,
  DateSegment,
  FieldError,
  Group,
  Label,
  Popover,
  Text,
} from 'react-aria-components/DatePicker';
import { omitUndefined } from '../../../utils/omitUndefined';
import { readIncompleteEntry } from './dateFieldValue';
import { getButtonClassName } from '../../Buttons/buttonClassName';

/** Orders segments day, month, year and starts weeks on Monday, whatever the browser locale. */
const PORTAL_LOCALE = 'en-AU';

export interface DatePickerFieldProps {
  /** Additional class name applied to the field container. */
  containerClassName?: string;
  /** Validation message displayed below the date segments. */
  errorMessage?: string;
  /** Id applied to the field wrapper for labels and focus links. */
  id: string;
  /** Contextual help content associated with the date input. */
  inlineHelp?: ReactNode;
  /** Prevents editing the date and opening the calendar. */
  isDisabled?: boolean;
  /** Prevents editing while keeping the date value visible. */
  isReadOnly?: boolean;
  /** Visible label for the date input. */
  label: string;
  /** Latest selectable calendar date, inclusive. */
  maxValue?: CalendarDate;
  /** Earliest selectable calendar date, inclusive. */
  minValue?: CalendarDate;
  /** Name assigned to the underlying date control. */
  name: string;
  /** Called when focus leaves the date control. */
  onBlur: () => void;
  /** Called with a completed calendar date or `null` when the date is cleared. */
  onChange: (value: CalendarDate | null) => void;
  /** Called on leaving the field with some segments filled and others empty. */
  onIncomplete?: (text: string) => void;
  /** Ref assigned to the field wrapper. */
  ref?: Ref<HTMLDivElement>;
  /** Controlled calendar value; `null` represents an empty date. */
  value: CalendarDate | null;
}

/** Forwards focus aimed at the field wrapper, such as an error-summary link, to the first date segment. */
const focusFirstSegment = (event: FocusEvent<HTMLElement>) => {
  if (event.target === event.currentTarget) {
    event.currentTarget
      .querySelector<HTMLElement>('[role="spinbutton"]')
      ?.focus();
  }
};

const DatePickerInput = () => (
  <Group className='input-group date-picker-group w-md-50'>
    <DateInput
      className={({ isInvalid }) =>
        `form-control form-field date-picker-input ${isInvalid ? 'is-invalid' : ''}`
      }
    >
      {(segment) => (
        <DateSegment segment={segment} className='date-picker-segment' />
      )}
    </DateInput>
    <Button className='custom-input-button'>
      <span className='icon-calendar' aria-hidden='true' />
    </Button>
  </Group>
);

type DateLimits = Pick<DatePickerFieldProps, 'maxValue' | 'minValue'>;

const isWithinLimits = (
  date: CalendarDate,
  { maxValue, minValue }: DateLimits,
) =>
  (!minValue || date.compare(minValue) >= 0) &&
  (!maxValue || date.compare(maxValue) <= 0);

/** Shortcuts under the calendar: pick today, or close without picking. */
const CalendarFooter = (limits: Readonly<DateLimits>) => {
  const state = use(DatePickerStateContext);
  const todayDate = today(getLocalTimeZone());

  const pickToday = () => {
    state?.setValue(todayDate);
    state?.setOpen(false);
  };

  return (
    <footer className='date-picker-calendar-footer'>
      <button
        type='button'
        className={getButtonClassName('nmi-secondary')}
        aria-label="Select today's date"
        disabled={!isWithinLimits(todayDate, limits)}
        onClick={pickToday}
      >
        Today
      </button>
      <button
        type='button'
        className={getButtonClassName('nmi-secondary')}
        aria-label='Close calendar'
        onClick={() => state?.setOpen(false)}
      >
        Close
      </button>
    </footer>
  );
};

const DatePickerCalendar = (limits: Readonly<DateLimits>) => (
  <Popover className='date-picker-popover' placement='bottom start'>
    <Dialog className='date-picker-dialog'>
      <Calendar className='date-picker-calendar'>
        <header className='date-picker-calendar-header'>
          <Button slot='previous' className='date-picker-nav'>
            <span aria-hidden='true'>&lsaquo;</span>
          </Button>
          <CalendarHeading />
          <Button slot='next' className='date-picker-nav'>
            <span aria-hidden='true'>&rsaquo;</span>
          </Button>
        </header>
        <CalendarGrid>
          {(date) => <CalendarCell date={date} className='date-picker-cell' />}
        </CalendarGrid>
      </Calendar>
      <CalendarFooter {...limits} />
    </Dialog>
  </Popover>
);

/**
 * Form-library neutral date field built on React Aria: a segmented day, month
 * and year input with a calendar popover. The owner supplies the value and the
 * error message. The wrapper takes focus (`tabIndex={-1}`) only so that hash
 * links can target `id`; it hands focus straight to the first segment.
 */
const DatePickerField = (props: Readonly<DatePickerFieldProps>) => {
  const {
    containerClassName,
    errorMessage,
    id,
    inlineHelp,
    isDisabled,
    isReadOnly,
    label,
    maxValue,
    minValue,
    name,
    onBlur,
    onChange,
    onIncomplete,
    ref,
    value,
  } = props;

  const captureIncomplete = (target: Element) => {
    const incomplete = readIncompleteEntry(target);
    if (incomplete) {
      onIncomplete?.(incomplete);
    }
  };

  const handleBlur = (event: FocusEvent) => {
    captureIncomplete(event.target);
    onBlur();
  };

  /** Enter submits the form without a blur, so capture a half-filled date first. */
  const handleKeyDown = (event: KeyboardEvent) => {
    if (event.key === 'Enter') {
      captureIncomplete(event.target as Element);
    }
  };

  return (
    <div
      id={id}
      ref={ref}
      tabIndex={-1}
      className={`form-field-container date-picker-field ${containerClassName ?? ''}`}
      onFocus={focusFirstSegment}
      onKeyDownCapture={handleKeyDown}
    >
      <I18nProvider locale={PORTAL_LOCALE}>
        <DatePicker
          granularity='day'
          isInvalid={!!errorMessage}
          name={name}
          onBlur={handleBlur}
          onChange={onChange}
          shouldForceLeadingZeros
          validationBehavior='aria'
          value={value}
          {...omitUndefined({ isDisabled, isReadOnly, maxValue, minValue })}
        >
          <Label className='form-label'>{label}</Label>
          {inlineHelp ? (
            <Text
              slot='description'
              elementType='p'
              className='contextual-help'
            >
              {inlineHelp}
            </Text>
          ) : null}
          <DatePickerInput />
          <FieldError className='invalid-feedback form-validation-message'>
            {errorMessage}
          </FieldError>
          <DatePickerCalendar {...omitUndefined({ maxValue, minValue })} />
        </DatePicker>
      </I18nProvider>
    </div>
  );
};

export default DatePickerField;
