import { CalendarDate } from '@internationalized/date';
import { describe, expect, it } from 'vitest';
import {
  toCalendarDate,
  readIncompleteEntry,
  toCalendarLimit,
  toStoredCalendarDate,
  toSummaryText,
} from '@/components/Inputs/RhfDatePicker/dateFieldValue';

describe('stored value to calendar date', () => {
  it.each([
    ['a stored date-time', '2026-08-14T00:00:00+00:00'],
    ['a date-only string', '2026-08-14'],
    ['a display date', '14/08/2026'],
  ])('reads %s', (_label, stored) => {
    expect.hasAssertions();

    expect(toCalendarDate(stored)?.toString()).toBe('2026-08-14');
  });

  it('reads the UTC calendar day of an API Date', () => {
    expect.hasAssertions();

    expect(toCalendarDate(new Date('2026-08-14T00:00:00Z'))?.toString()).toBe(
      '2026-08-14',
    );
  });

  it.each([null, undefined, '', 'not a date', '2026-02-31'])(
    'is null for %s',
    (stored) => {
      expect.hasAssertions();

      expect(toCalendarDate(stored)).toBeNull();
    },
  );
});

describe('calendar date to stored value', () => {
  it('stores a calendar date as a UTC midnight date-time', () => {
    expect.hasAssertions();

    expect(toStoredCalendarDate(new CalendarDate(2026, 8, 14))).toBe(
      '2026-08-14T00:00:00+00:00',
    );
  });

  it('stores a cleared field as null', () => {
    expect.hasAssertions();

    expect(toStoredCalendarDate(null)).toBeNull();
  });
});

describe('picker limit', () => {
  it('uses the local calendar day of a Date', () => {
    expect.hasAssertions();

    expect(toCalendarLimit(new Date(2026, 7, 14, 23, 30))?.toString()).toBe(
      '2026-08-14',
    );
  });

  it('is undefined when no limit is set', () => {
    expect.hasAssertions();

    expect(toCalendarLimit(undefined)).toBeUndefined();
  });
});

describe('date field summary text', () => {
  it('formats a stored date for display', () => {
    expect.hasAssertions();

    expect(toSummaryText('2026-03-05')).toBe('05 Mar 2026');
  });

  it('keeps text that is not a date as typed', () => {
    expect.hasAssertions();

    expect(toSummaryText('not a date')).toBe('not a date');
  });

  it.each([null, undefined])('is empty for %s', (value) => {
    expect.hasAssertions();

    expect(toSummaryText(value)).toBe('');
  });
});

describe(readIncompleteEntry, () => {
  const buildGroup = (cells: (string | null)[]) => {
    const group = document.createElement('div');
    group.setAttribute('role', 'group');
    for (const cell of cells) {
      const segment = document.createElement('span');
      segment.setAttribute('role', 'spinbutton');
      segment.textContent = cell ?? 'dd';
      if (cell === null) {
        segment.setAttribute('data-placeholder', 'true');
      }
      group.append(segment);
    }
    return group;
  };

  it('returns the typed text when some segments are empty', () => {
    expect.hasAssertions();

    const group = buildGroup(['14', null, null]);

    expect(readIncompleteEntry(group)).toBe('14/dd/dd');
  });

  it.each([
    ['complete', ['14', '08', '2026']],
    ['empty', [null, null, null]],
  ])('returns null when the date is %s', (_label, cells) => {
    expect.hasAssertions();

    const group = buildGroup(cells);

    expect(readIncompleteEntry(group)).toBeNull();
  });

  it('returns null outside a date group', () => {
    expect.hasAssertions();

    expect(readIncompleteEntry(document.createElement('div'))).toBeNull();
  });
});
