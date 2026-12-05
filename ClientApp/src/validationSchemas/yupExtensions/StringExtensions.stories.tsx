import * as Yup from 'yup';
import preview from '../../../../.storybook/preview';
import { expect } from 'storybook/test';
import './index';
import { registerYupStringExtensions } from './stringExtensions';

type ValidationCase = readonly [Yup.AnySchema, unknown, boolean];

const validationCases: readonly ValidationCase[] = [
  [Yup.string().fixedDigits(4), '1234', true],
  [Yup.string().fixedDigits(4), '12a4', false],
  [Yup.string().numbersOnly(), '1234', true],
  [Yup.string().numbersOnly(), '12a4', false],
  [Yup.string().numbersOnly().strict(), 1234, false],
  [Yup.string().minValue(2), '12', true],
  [Yup.string().minValue(2), '1', false],
  [Yup.string().minValue(2), 'a', false],
  [Yup.string().maxValue(12), '12', true],
  [Yup.string().maxValue(12), '13', false],
  [Yup.string().maxValue(12), 'a', false],
  [Yup.string().decimalNumbersOnly(), '-1.5', true],
  [Yup.string().decimalNumbersOnly(), '1.', true],
  [Yup.string().postcode(), '2600', true],
  [Yup.string().postcode(), '0100', false],
  [Yup.string().postcode(), '', true],
  [Yup.string().postcode(), ' ', true],
  [Yup.string().addressFormat(), '10 Main Street', true],
  [Yup.string().addressFormat(), '<bad>', false],
  [Yup.string().phone(), '02 1234 5678', true],
  [Yup.string().phone(), '1300 123 456', true],
  [Yup.string().phone(), '13 12 34', true],
  [Yup.string().phone(), '0412 345 678', true],
  [Yup.string().phone(true), '0412 345 678', true],
  [Yup.string().phone(true), '02 1234 5678', false],
  [Yup.string().phone(false), 'bad', false],
  [Yup.string().email(), 'person@example.gov.au', true],
  [Yup.string().email(), 'person@@example.gov.au', false],
  [Yup.string().email(), '.person@example.gov.au', false],
  [Yup.string().email(), 'person@localhost', false],
  [Yup.string().email(), 'person@example.1a', false],
  [Yup.string().email(), 'person@-example.gov.au', false],
  [Yup.string().minEntered(3), 'abc', true],
  [Yup.string().minEntered(3), 'ab', false],
  [Yup.string().allowedFormat(false), 'A-1, B', true],
  [Yup.string().allowedFormat(false), '@', false],
  [Yup.string().allowedFormat(), 'A@B', true],
  [Yup.string().nameAllowedFormat(false), 'O Neil', true],
  [Yup.string().nameAllowedFormat(false), '1', false],
  [Yup.string().nameAllowedFormat(), 'Alex', true],
  [Yup.string().nameAllowedFormat(), 'Alex!', false],
  [Yup.string().businessName(), 'NMI & Co', true],
  [Yup.string().businessName(), '<NMI>', false],
  [Yup.string().noConsecutiveChars(), 'AB-BA', true],
  [Yup.string().noConsecutiveChars(), 'ABBB', false],
  [Yup.string().noConsecutiveChars(1), 'aa', false],
  [Yup.string().atLeastOneChar(), 'NMI 2026', true],
  [Yup.string().atLeastOneChar(), '1234', false],
  [Yup.string().noConsecutivePuncuation(), 'NMI-Portal', true],
  [Yup.string().noConsecutivePuncuation(), 'NMI  Portal', false],
  [Yup.string().numberWithinRange(1, 3), '2.5', true],
  [Yup.string().numberWithinRange(1, 3), '4', false],
  [Yup.string().maxLength(3), 'abc', true],
  [Yup.string().maxLength(3), 'abcd', false],
  [Yup.string().isRequired(), 'NMI', true],
  [Yup.string().isRequired(), '  ', false],
  [Yup.string().isRequired().nullable(), '', true],
  [Yup.string().isRequired().nullable(), null, false],
  [Yup.string().numbersOnly(), undefined, true],
  [Yup.string().numbersOnly(), '', true],
  [Yup.string().numbersOnly().nullable(), null, true],
];

const errorCases = [
  [Yup.string().fixedDigits(2, 'Code'), '1'],
  [Yup.string().numbersOnly('Code'), 'A'],
  [Yup.string().minValue(2, 'Minimum'), '1'],
  [Yup.string().maxValue(2, 'Maximum'), '3'],
  [Yup.string().decimalNumbersOnly('Amount'), '1x'],
  [Yup.string().postcode('Postcode'), '0100'],
  [Yup.string().addressFormat('Address'), '<bad>'],
  [Yup.string().phone(false, 'Phone'), 'bad'],
  [Yup.string().email('Email'), 'bad'],
  [Yup.string().noConsecutivePuncuation('Name'), 'a  b'],
  [Yup.string().atLeastOneChar('Code'), '123'],
  [Yup.string().noConsecutiveChars(3, 'Code'), 'aaa'],
  [Yup.string().allowedFormat(false, 'Code'), '@'],
  [Yup.string().nameAllowedFormat(false, 'Name'), '1'],
  [Yup.string().businessName('Business'), '<bad>'],
  [Yup.string().minEntered(2, 'Name'), 'a'],
  [Yup.string().numberWithinRange(1, 2, 'Range'), '3'],
  [Yup.string().maxLength(2, 'Name'), 'abc'],
  [Yup.string().isRequired('Name'), ''],
] as const;

const assertValidationCases = async () => {
  const failures = validationCases
    .filter(
      ([schema, value, expected]) => schema.isValidSync(value) !== expected,
    )
    .map(([schema, value, expected]) => ({
      schema: schema.tests.map((test) => test.OPTIONS?.name ?? ''),
      value,
      expected,
      actual: schema.isValidSync(value),
    }));

  await expect(JSON.stringify(failures)).toBe('[]');
};

const assertErrorMessages = async () => {
  await Promise.all(
    errorCases.map(([schema, value]) =>
      expect(() => schema.validateSync(value)).toThrow(),
    ),
  );
  await expect(() =>
    Yup.string()
      .fixedDigits(2, 'Code', 'Custom fixed digits')
      .validateSync('1'),
  ).toThrow('Custom fixed digits');
  await expect(() =>
    Yup.string().numbersOnly('Code').validateSync('A'),
  ).toThrow('Code must only include numbers');
};

const assertStrictTypeGuard = async () => {
  const validation = Yup.string()
    .numbersOnly()
    .tests.find((test) => test.OPTIONS?.name === 'numbersOnly')?.OPTIONS?.test;
  if (!validation) {
    throw new Error('The numbersOnly validator was not registered.');
  }

  const context = { schema: Yup.string() } as unknown as Yup.TestContext;
  await expect(validation.call(context, 42, context)).toBe(false);
};

const ValidationHarness = () => <p>Custom string validation rules</p>;

const meta = preview.meta({ component: ValidationHarness });

export const ExercisesStringExtensions = meta.story({
  play: async ({ canvas }) => {
    await expect(
      canvas.getByText('Custom string validation rules'),
    ).toBeVisible();
    registerYupStringExtensions();
    await assertValidationCases();
    await assertErrorMessages();
    await assertStrictTypeGuard();
  },
});
