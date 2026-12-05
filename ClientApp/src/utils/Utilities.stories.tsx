import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';
import {
  base64toBlob,
  containsWhitespace,
  formatBytes,
  formatCurrencyAmount,
  formatDate,
  formatDateStringToUTC,
  formatDateTimeToString,
  formatDateToString,
  formatDateToUTC,
  formatFullName,
  formatReportingPeriod,
  head,
  isDateValid,
  joinNameParts,
  nullOrUndefinedToEmpty,
  parseDate,
  parseDateUTC,
  parseDateWithTime,
  prefixedPropertyOf,
  propertyOf,
  removeEmptyKeys,
  sleep,
  splitPascalCase,
  tail,
} from './index';

const assertObjectUtilities = async () => {
  await expect(containsWhitespace('two words')).toBe(true);
  await expect(containsWhitespace('single')).toBe(false);
  await expect(tail([1, 2, 3])).toEqual([2, 3]);
  await expect(tail([])).toEqual([]);
  await expect(head([1, 2, 3])).toBe(1);
  await expect(propertyOf<{ name: string }>('name')).toBe('name');
  await expect(prefixedPropertyOf<{ name: string }>('account')('name')).toBe(
    'account.name',
  );

  const cleaned = removeEmptyKeys(
    {
      empty: '',
      whitespace: '   ',
      nullValue: null,
      undefinedValue: undefined,
      retained: 0,
      nested: { remove: null, keep: 'value' },
      items: [{ remove: '' }, { keep: true }, 'text', null],
      excluded: 'filtered',
    },
    ([key]) => key !== 'excluded',
  );
  await expect(cleaned).toEqual({
    retained: 0,
    nested: { keep: 'value' },
    items: [{}, { keep: true }, 'text', null],
  });
  await expect(removeEmptyKeys({ empty: '', kept: false })).toEqual({
    kept: false,
  });

  await expect(
    nullOrUndefinedToEmpty({
      nullValue: null,
      undefinedValue: undefined,
      nested: { empty: undefined, value: 'kept' },
      items: [{ empty: null }, null, undefined, 0],
    }),
  ).toEqual({
    nullValue: '',
    undefinedValue: '',
    nested: { empty: '', value: 'kept' },
    items: [{ empty: '' }, null, undefined, 0],
  });
};

const assertDateUtilities = async () => {
  const localDate = new Date(2024, 0, 2, 15, 30);
  await expect(parseDate('02/01/2024')?.getHours()).toBe(0);
  await expect(parseDate('not a date')).toBeUndefined();
  await expect(parseDateWithTime('2024-01-02T15:30:00+11:00')).toBeInstanceOf(
    Date,
  );
  await expect(parseDateWithTime('not a date')).toBeUndefined();
  await expect(parseDateWithTime(localDate)).toBe(localDate);
  await expect(parseDateUTC('2024-01-02T15:30:00+11:00')?.getHours()).toBe(0);
  await expect(parseDateUTC('not a date')).toBeUndefined();
  await expect(parseDateUTC(new Date(2024, 0, 2, 15, 30))?.getHours()).toBe(0);
  await expect(Reflect.apply(parseDate, undefined, [42])).toBeUndefined();

  await expect(isDateValid(null)).toBe(false);
  await expect(isDateValid(undefined)).toBe(false);
  await expect(isDateValid('   ')).toBe(false);
  await expect(isDateValid('not a date')).toBe(false);
  await expect(isDateValid(localDate)).toBe(true);
  await expect(isDateValid('02/01/2024')).toBe(true);
  await expect(formatDateToUTC(null)).toBeNull();
  await expect(formatDateToUTC('not a date')).toBeNull();
  await expect(formatDateToUTC('02/01/2024')).toContain('2024-01-02T00:00:00');
  await expect(formatDateStringToUTC()).toBeUndefined();
  await expect(formatDateStringToUTC('')).toBeUndefined();
  await expect(formatDateStringToUTC('2024-01-02')?.toISOString()).toBe(
    '2024-01-02T00:00:00.000Z',
  );
  await expect(formatDate(null)).toBe('');
  await expect(formatDate(undefined)).toBe('');
  await expect(formatDate(localDate)).not.toBe('');
  await expect(formatDateToString(null)).toBeNull();
  await expect(formatDateToString(undefined)).toBeNull();
  await expect(formatDateToString('not a date')).toBeNull();
  await expect(formatDateToString('02/01/2024')).toBe('2 Jan 2024');
  await expect(formatDateTimeToString(null)).toBeNull();
  await expect(formatDateTimeToString(undefined)).toBeNull();
  await expect(formatDateTimeToString('not a date')).toBeNull();
  await expect(
    formatDateTimeToString('2024-01-02T15:30:00+11:00'),
  ).not.toBeNull();
  await expect(formatDateToString(localDate, 'yyyy')).toBe('2024');
  await expect(formatDateTimeToString(localDate, 'yyyy')).toBe('2024');
};

const assertFormattingUtilities = async () => {
  await expect(formatBytes(0)).toBe('0 Bytes');
  await expect(formatBytes(1024)).toBe('1 kb');
  await expect(formatBytes(-5)).toBe('NaN bytes');
  await expect(formatBytes(1024 ** 10)).toMatch(/ yb$/u);
  await expect(formatBytes(1.25, -2)).toBe('1 bytes');
  await expect(formatDate(new Date(2024, 0, 2))).toBe('02 Jan 2024');
  await expect(formatReportingPeriod('CY 2024')).toBe('2024');
  await expect(formatReportingPeriod('FY 2021-2022')).toBe('2021-22');
  await expect(splitPascalCase('FirstName', 'lower')).toBe('first name');
  await expect(splitPascalCase('FirstName', 'sentence')).toBe('First name');
  await expect(splitPascalCase('FirstName', 'upper')).toBe('First Name');
  await expect(splitPascalCase('lowercase', 'lower')).toBe('lowercase');
  await expect(splitPascalCase('lowercase', 'upper')).toBe('lowercase');
  await expect(splitPascalCase('', 'sentence')).toBe('');
};

const assertBinaryAndNameUtilities = async () => {
  await expect(base64toBlob('', 'text/plain').size).toBe(0);
  await expect(
    base64toBlob('AQIDBA==', 'application/octet-stream', 2).size,
  ).toBe(4);

  const codePointAtDescriptor = Object.getOwnPropertyDescriptor(
    String.prototype,
    'codePointAt',
  );
  let fallbackBlob: Blob | undefined;
  try {
    Object.defineProperty(String.prototype, 'codePointAt', {
      configurable: true,
      value: () => undefined,
    });
    fallbackBlob = base64toBlob('AQ==', 'application/octet-stream');
  } finally {
    if (codePointAtDescriptor) {
      Object.defineProperty(
        String.prototype,
        'codePointAt',
        codePointAtDescriptor,
      );
    }
  }
  await expect(fallbackBlob.size).toBe(1);

  await expect(joinNameParts('Ada', '', undefined, 'Lovelace')).toBe(
    'Ada Lovelace',
  );
  await expect(formatFullName(undefined)).toBe('');
  await expect(formatFullName({})).toBe('');
  await expect(formatFullName({ firstName: 'Ada', lastName: 'Lovelace' })).toBe(
    'Ada Lovelace',
  );
  await expect(formatCurrencyAmount(null)).toBeNull();
  await expect(formatCurrencyAmount(undefined)).toBeNull();
  await expect(formatCurrencyAmount(0)).toContain('$');
};

const assertUnreachableFallbacks = async () => {
  const arrayAtDescriptor = Object.getOwnPropertyDescriptor(
    Array.prototype,
    'at',
  );
  let fallbackUnit: string | undefined;
  try {
    Object.defineProperty(Array.prototype, 'at', {
      configurable: true,
      value: () => undefined,
    });
    fallbackUnit = formatBytes(1);
  } finally {
    if (arrayAtDescriptor) {
      Object.defineProperty(Array.prototype, 'at', arrayAtDescriptor);
    }
  }
  await expect(fallbackUnit).toBe('1 bytes');
};

const meta = {
  component: () => <output>Shared utility behavior is checked in play.</output>,
  title: 'Utilities/Shared utilities',
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const CoversSharedUtilities: Story = {
  play: async () => {
    await sleep(0);
    await assertObjectUtilities();
    await assertDateUtilities();
    await assertFormattingUtilities();
    await assertBinaryAndNameUtilities();
    await assertUnreachableFallbacks();
  },
};
