import { CalendarDate } from '@internationalized/date';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';
import {
  readIncompleteEntry,
  toCalendarDate,
  toCalendarLimit,
  toStoredCalendarDate,
  toSummaryText,
} from './dateFieldValue';
import {
  dateOnlyToApiDate,
  dateOnlyToPickerDate,
  parseApiDateOnlyInput,
  parseDateOnlyInput,
  parseDateOnlyValue,
} from '../../../utils/dateOnly';

const DateFieldValueCoverage = () => <output>Date field values</output>;

const meta = {
  component: DateFieldValueCoverage,
  title: 'Components/Inputs/DateFieldValue',
  tags: ['!autodocs'],
} satisfies Meta<typeof DateFieldValueCoverage>;

export default meta;
type Story = StoryObj<typeof meta>;

const verifyDateParsing = async () => {
  await expect(parseDateOnlyValue(' 2024-04-01 ')).toBe('2024-04-01');
  await expect(parseDateOnlyValue('2024-02-30')).toBeUndefined();
  await expect(parseDateOnlyValue('invalid')).toBeUndefined();
  await expect(parseDateOnlyInput(null)).toBeUndefined();
  await expect(parseDateOnlyInput(new Date(Number.NaN))).toBeUndefined();
  await expect(parseDateOnlyInput('2024-04-01T12:00:00Z')).toBe('2024-04-01');
  await expect(parseDateOnlyInput('01/04/2024')).toBe('2024-04-01');
  await expect(parseDateOnlyInput('invalid')).toBeUndefined();
  await expect(parseApiDateOnlyInput(new Date(Date.UTC(2024, 3, 1)))).toBe(
    '2024-04-01',
  );
  await expect(parseApiDateOnlyInput(new Date(Number.NaN))).toBeUndefined();
};

const verifyDateConversions = async () => {
  const calendarDate = new CalendarDate(2024, 4, 1);
  const dateOnly = parseDateOnlyValue('2024-04-01');
  if (!dateOnly) throw new Error('A valid date did not parse.');

  await expect(toCalendarDate('2024-04-01')?.toString()).toBe('2024-04-01');
  await expect(toCalendarDate('invalid')).toBeNull();
  await expect(toStoredCalendarDate(calendarDate)).toMatch(
    /^2024-04-01T00:00:00/,
  );
  await expect(toStoredCalendarDate(null)).toBeNull();
  await expect(toCalendarLimit(new Date(2024, 3, 1))?.toString()).toBe(
    '2024-04-01',
  );
  await expect(toCalendarLimit(undefined)).toBeUndefined();
  await expect(toCalendarLimit(new Date(Number.NaN))).toBeUndefined();
  await expect(toSummaryText('2024-04-01')).toBe('01 Apr 2024');
  await expect(toSummaryText(undefined)).toBe('');
  await expect(dateOnlyToApiDate(dateOnly).toISOString()).toBe(
    '2024-04-01T00:00:00.000Z',
  );
  await expect(dateOnlyToPickerDate(dateOnly).getHours()).toBe(12);
};

const verifyIncompleteEntries = async () => {
  const outsideGroup = document.createElement('span');
  await expect(readIncompleteEntry(outsideGroup)).toBeNull();
  await expect(
    readIncompleteEntry(
      createDateGroup([
        { value: '', placeholder: true },
        { value: '', placeholder: true },
        { value: '', placeholder: true },
      ]),
    ),
  ).toBeNull();
  await expect(
    readIncompleteEntry(
      createDateGroup([
        { value: '14', placeholder: false },
        { value: '04', placeholder: false },
        { value: '2024', placeholder: false },
      ]),
    ),
  ).toBeNull();
  await expect(
    readIncompleteEntry(
      createDateGroup([
        { value: '14', placeholder: false },
        { value: '', placeholder: true },
        { value: '2024', placeholder: false },
      ]),
    ),
  ).toBe('14//2024');
};

const createDateGroup = (
  segments: { value: string; placeholder: boolean }[],
) => {
  const group = document.createElement('div');
  group.setAttribute('role', 'group');

  segments.forEach(({ value, placeholder }) => {
    const segment = document.createElement('span');
    segment.setAttribute('role', 'spinbutton');
    segment.textContent = value;
    if (placeholder) segment.dataset['placeholder'] = 'true';
    group.append(segment);
  });

  return group;
};

export const CoversDateConversions: Story = {
  play: async () => {
    await verifyDateParsing();
    await verifyDateConversions();
    await verifyIncompleteEntries();
  },
};
