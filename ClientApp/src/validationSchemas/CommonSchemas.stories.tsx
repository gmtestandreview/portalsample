import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';
import {
  emailSchema,
  extAlphaNumMultiLineMatchRegex,
  extAlphaNumSingleLineMatchRegex,
  isEmptyDate,
  isFutureDate,
  isValidAbn,
  nullableDate,
  nullableString,
  numberToText,
  oneOfEnum,
  requiredNullableDate,
  requiredNullableString,
  serialNumMatchRegEx,
  websiteUrlSchema,
} from './common';
import { IsEmpty, NotEmpty } from './stringPredicates';
import {
  phoneRequiredSchema,
  roleSchema,
  titleSchema,
} from './contactValidation';

const assertDateSchemas = async () => {
  await expect(isEmptyDate(undefined)).toBe(true);
  await expect(isEmptyDate(null)).toBe(true);
  await expect(isEmptyDate('   ')).toBe(true);
  await expect(isEmptyDate(4)).toBe(false);
  await expect(isEmptyDate('today')).toBe(false);

  const isFuture = isFutureDate();
  await expect(isFuture(null)).toBe(true);
  await expect(isFuture('invalid')).toBe(true);
  await expect(isFuture(new Date(2020, 0, 1))).toBe(false);
  await expect(isFuture(new Date(Date.now() + 2 * 86_400_000))).toBe(true);

  await expect(nullableDate('Date').isValid(null)).resolves.toBe(true);
  await expect(nullableDate('Date').isValid('')).resolves.toBe(true);
  await expect(
    nullableDate('Date').isValid(new Date(2024, 0, 2)),
  ).resolves.toBe(true);
  await expect(nullableDate('Date').isValid('not a date')).resolves.toBe(false);
  await expect(nullableDate('Date').isValid(42)).resolves.toBe(false);
  await expect(
    nullableDate('Date').isValid(new Date(10_000, 1, 1)),
  ).resolves.toBe(false);
  await expect(requiredNullableDate('Date').isValid('')).resolves.toBe(false);
  await expect(
    requiredNullableDate('Date').isValid(new Date(2024, 0, 2)),
  ).resolves.toBe(true);
};

const assertStringSchemas = async () => {
  const nonString = { toString: () => ({}) };
  await expect(NotEmpty(undefined)).toBe(false);
  await expect(NotEmpty(null)).toBe(false);
  await expect(NotEmpty('   ')).toBe(false);
  await expect(NotEmpty(' Example ')).toBe(true);
  await expect(IsEmpty(undefined)).toBe(true);
  await expect(IsEmpty(null)).toBe(true);
  await expect(IsEmpty('   ')).toBe(true);
  await expect(IsEmpty(' Example ')).toBe(false);
  await expect(nullableString('Name').isValid('  Example  ')).resolves.toBe(
    true,
  );
  await expect(nullableString('Name').isValid(nonString)).resolves.toBe(true);
  await expect(
    requiredNullableString('Name').isValid('  Example  '),
  ).resolves.toBe(true);
  await expect(requiredNullableString('Name').isValid(nonString)).resolves.toBe(
    false,
  );
  await expect(requiredNullableString('Name').isValid('   ')).resolves.toBe(
    false,
  );
  await expect(requiredNullableString('Name').isValid(undefined)).resolves.toBe(
    false,
  );

  await expect(
    emailSchema('Email').isValid('person@example.com'),
  ).resolves.toBe(true);
  await expect(emailSchema('Email').isValid('invalid')).resolves.toBe(false);
  await expect(emailSchema('Email', false).isValid('')).resolves.toBe(true);
  await expect(emailSchema('Email', false).isValid('invalid')).resolves.toBe(
    false,
  );

  await expect(websiteUrlSchema('Invalid URL').isValid('')).resolves.toBe(true);
  await expect(
    websiteUrlSchema('Invalid URL', false).isValid(''),
  ).resolves.toBe(false);
  await expect(
    websiteUrlSchema('Invalid URL').isValid('https://www.example.com/path?a=1'),
  ).resolves.toBe(true);
  await expect(
    websiteUrlSchema('Invalid URL').isValid('http://example.com'),
  ).resolves.toBe(true);
  await expect(
    websiteUrlSchema('Invalid URL').isValid('www.example.com'),
  ).resolves.toBe(true);
  await expect(
    websiteUrlSchema('Invalid URL').isValid('.example.com'),
  ).resolves.toBe(false);
  await expect(
    websiteUrlSchema('Invalid URL').isValid('example.'),
  ).resolves.toBe(false);
  await expect(
    websiteUrlSchema('Invalid URL').isValid('https://example.c'),
  ).resolves.toBe(false);
  await expect(
    websiteUrlSchema('Invalid URL').isValid('example.com/<script>'),
  ).resolves.toBe(false);
};

const assertContactSchemas = async () => {
  await expect(titleSchema('Title').isValid('Dr')).resolves.toBe(true);
  await expect(titleSchema('Title').isValid('')).resolves.toBe(false);
  await expect(titleSchema('Title', false).isValid('')).resolves.toBe(true);
  await expect(roleSchema('Role').isValid('Manager')).resolves.toBe(true);
  await expect(roleSchema('Role', false).isValid('')).resolves.toBe(true);
  await expect(
    phoneRequiredSchema('Business phone').isValid('02 1234 5678'),
  ).resolves.toBe(true);
  await expect(
    phoneRequiredSchema('Business phone').isValid('bad'),
  ).resolves.toBe(false);
};

const assertOtherSchemas = async () => {
  await expect(
    oneOfEnum(['draft', 'submitted']).isValid('draft'),
  ).resolves.toBe(true);
  await expect(
    oneOfEnum(['draft', 'submitted']).isValid('unknown'),
  ).resolves.toBe(false);

  await expect(isValidAbn('51824753556')).toBe(true);
  await expect(isValidAbn('51824753557')).toBe(false);
  await expect(isValidAbn('123')).toBe(false);
  await expect(isValidAbn('518 247 53556')).toBe(false);

  await expect(numberToText(1)).toBe('one');
  await expect(numberToText(10)).toBe('ten');
  await expect(numberToText(0)).toBe('0');
  await expect(numberToText(11)).toBe('11');
  await expect(serialNumMatchRegEx.test('Serial #123')).toBe(true);
  await expect(extAlphaNumSingleLineMatchRegex.test('Reference-123')).toBe(
    true,
  );
  await expect(extAlphaNumMultiLineMatchRegex.test('Line one\nLine two')).toBe(
    true,
  );
};

const meta = {
  component: () => (
    <output>Common validation behavior is checked in play.</output>
  ),
  title: 'Validation/Common schemas',
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const CoversCommonSchemas: Story = {
  play: async () => {
    await assertDateSchemas();
    await assertStringSchemas();
    await assertContactSchemas();
    await assertOtherSchemas();
  },
};
