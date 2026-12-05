import { useState } from 'react';
import type { CalendarDate } from '@internationalized/date';
import { toCalendarDate, toStoredCalendarDate } from './dateFieldValue';
import type { DateFieldValue } from './dateFieldValue';

/**
 * Holds the date being entered as the picker's own value. React Aria resets its
 * segments to the value it is given after each change it emits, so feeding it
 * the form's stored value would wipe a date still being typed (the year passes
 * through 0002, 0020 and 0202). The draft follows the stored value only when
 * something other than this field changed it, such as a form reset.
 *
 * `storeIncomplete` stores the text of a half-filled date without touching the
 * draft, so the segments keep what was typed and validation can reject it.
 */
export const useDraftCalendarDate = (
  storedValue: DateFieldValue,
  onStoredChange: (stored: string | null) => void,
) => {
  const [draft, setDraft] = useState(() => toCalendarDate(storedValue));
  const [ownValue, setOwnValue] = useState(storedValue);

  if (storedValue !== ownValue) {
    setOwnValue(storedValue);
    setDraft(toCalendarDate(storedValue));
  }

  const store = (stored: string | null) => {
    setOwnValue(stored);
    onStoredChange(stored);
  };

  const changeDraft = (date: CalendarDate | null) => {
    setDraft(date);
    store(toStoredCalendarDate(date));
  };

  return { draft, changeDraft, storeIncomplete: store };
};
