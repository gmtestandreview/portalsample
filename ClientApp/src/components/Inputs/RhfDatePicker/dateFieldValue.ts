import { parseDate } from '@internationalized/date';
import type { CalendarDate } from '@internationalized/date';
import {
  dateOnlyToStoredDateTimeString,
  formatDateOnlyForDisplay,
  parseApiDateOnlyInput,
  parseDateOnlyInput,
} from '../../../utils/dateOnly';
import type { DateOnlyValue } from '../../../utils/dateOnly';

/** What a form library may hold for a date field. */
export type DateFieldValue = string | Date | null | undefined;

/** The calendar date for a stored value; null when unset or not a date. */
export const toCalendarDate = (value: DateFieldValue): CalendarDate | null => {
  const dateOnlyValue = parseApiDateOnlyInput(value);
  return dateOnlyValue ? parseDate(dateOnlyValue) : null;
};

/** The stored value for a picked calendar date; null when the field is cleared. */
export const toStoredCalendarDate = (
  date: CalendarDate | null,
): string | null =>
  date
    ? dateOnlyToStoredDateTimeString(date.toString() as DateOnlyValue)
    : null;

/** The picker limit for a local `Date` bound such as `minDate`. */
export const toCalendarLimit = (
  limit: Date | undefined,
): CalendarDate | undefined => {
  const dateOnlyValue = parseDateOnlyInput(limit);
  return dateOnlyValue ? parseDate(dateOnlyValue) : undefined;
};

/** Text for a date field shown as a summary. */
export const toSummaryText = (value: DateFieldValue): string => {
  const dateOnlyValue = parseApiDateOnlyInput(value);
  return dateOnlyValue
    ? formatDateOnlyForDisplay(dateOnlyValue)
    : String(value ?? '');
};

/**
 * Reads what is typed in a date group that is only partly filled, such as
 * `14/mm/yyyy`. Returns `null` when the group is empty or complete, or when
 * `from` is not inside a date group. The segments carry React Aria's
 * documented `data-placeholder` marker while they are empty.
 */
export const readIncompleteEntry = (from: Element): string | null => {
  const group = from.closest('[role="group"]');
  const segments = [
    ...(group?.querySelectorAll<HTMLElement>('[role="spinbutton"]') ?? []),
  ];
  const emptyCount = segments.filter(
    (segment) => 'placeholder' in segment.dataset,
  ).length;
  if (emptyCount === 0 || emptyCount === segments.length) {
    return null;
  }
  return segments.map((segment) => segment.textContent.trim()).join('/');
};
