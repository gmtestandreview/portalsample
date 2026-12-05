import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';
import {
  ApplicationType,
  CRMLookupTypes,
  PatternApprovalRequiredValueOptions,
  ServiceType,
  State,
  Title,
} from '../api/web-api-client';
import { HttpStatusCode } from '../types';
import {
  toApplicationType,
  toCRMLookupTypes,
  toHttpStatusCode,
  toPatternApprovalRequiredValueOptions,
  toServiceType,
  toState,
  toTitle,
} from './apiEnumMappings';
import { areFormValuesEqual } from './areFormValuesEqual';
import { omitKeys } from './omitKeys';
import { omitUndefined } from './omitUndefined';
import { orIfEmpty } from './orIfEmpty';
import { removeSupplementaryPlaneCharacters } from './removeSupplementaryPlaneCharacters';

const firstStringValue = (values: object) => {
  const value = Object.values(values).find(
    (entry) => typeof entry === 'string',
  );
  if (typeof value !== 'string') {
    throw new TypeError('Expected an enum with string values.');
  }
  return value;
};

const assertEnumMappings = async () => {
  const applicationType = firstStringValue(ApplicationType);
  const crmLookupType = firstStringValue(CRMLookupTypes);
  const serviceType = firstStringValue(ServiceType);
  const state = firstStringValue(State);
  const title = firstStringValue(Title);
  const requiredOption = firstStringValue(PatternApprovalRequiredValueOptions);

  await expect(toApplicationType(applicationType)).toBe(applicationType);
  await expect(toCRMLookupTypes(crmLookupType)).toBe(crmLookupType);
  await expect(toServiceType(serviceType)).toBe(serviceType);
  await expect(toState(state)).toBe(state);
  await expect(toTitle(title)).toBe(title);
  await expect(toPatternApprovalRequiredValueOptions(requiredOption)).toBe(
    requiredOption,
  );
  await expect(toApplicationType(42)).toBeUndefined();
  await expect(toServiceType('unknown')).toBeUndefined();

  const statuses = [
    HttpStatusCode.Forbidden,
    HttpStatusCode.NotFound,
    HttpStatusCode.Conflict,
    HttpStatusCode.Gone,
    HttpStatusCode.PreconditionFailed,
    HttpStatusCode.UnprocessableEntity,
    HttpStatusCode.InternalServerError,
    HttpStatusCode.ServiceUnavailable,
  ];
  await Promise.all(
    statuses.map((status) => expect(toHttpStatusCode(status)).toBe(status)),
  );
  await expect(toHttpStatusCode(200)).toBeUndefined();
};

const assertFormEquality = async () => {
  const shared = { nested: [1, 'two'] };
  await expect(areFormValuesEqual(shared, shared)).toBe(true);
  await expect(areFormValuesEqual(Number.NaN, Number.NaN)).toBe(true);
  await expect(areFormValuesEqual(Number.NaN, 1)).toBe(false);
  await expect(
    areFormValuesEqual(new Date(2024, 0, 2), new Date(2024, 0, 2)),
  ).toBe(true);
  await expect(
    areFormValuesEqual(new Date(2024, 0, 2), new Date(2024, 0, 3)),
  ).toBe(false);
  await expect(
    areFormValuesEqual(new Date(Number.NaN), new Date(Number.NaN)),
  ).toBe(true);
  await expect(areFormValuesEqual(new Date(2024, 0, 2), 0)).toBe(false);
  await expect(areFormValuesEqual(null, {})).toBe(false);
  await expect(areFormValuesEqual(undefined, {})).toBe(false);
  await expect(areFormValuesEqual([1, { value: 2 }], [1, { value: 2 }])).toBe(
    true,
  );
  await expect(areFormValuesEqual([1], [1, 2])).toBe(false);
  await expect(areFormValuesEqual([1], { 0: 1 })).toBe(false);
  await expect(areFormValuesEqual([{ value: 1 }], [{ value: 2 }])).toBe(false);
  await expect(areFormValuesEqual('left', 'right')).toBe(false);
  await expect(areFormValuesEqual({}, {})).toBe(true);
  await expect(areFormValuesEqual({ first: 1 }, { second: 1 })).toBe(false);
  await expect(areFormValuesEqual({ first: 1 }, { first: 1, extra: 2 })).toBe(
    false,
  );
  await expect(
    areFormValuesEqual(Object.create(null), Object.create(null)),
  ).toBe(true);
  await expect(areFormValuesEqual(new Map(), new Map())).toBe(false);
};

const assertObjectUtilities = async () => {
  const source = { keep: 1, remove: 2, undefinedValue: undefined };
  await expect(
    omitKeys(source, 'remove', 'missing' as keyof typeof source),
  ).toEqual({ keep: 1, undefinedValue: undefined });
  await expect(source).toEqual({
    keep: 1,
    remove: 2,
    undefinedValue: undefined,
  });

  const symbolKey = Symbol('visible');
  const values = { keep: 0, omit: undefined, [symbolKey]: 'symbol' };
  Object.defineProperty(values, 'hidden', { value: 'hidden' });
  const withoutUndefined = omitUndefined(values);
  await expect(Reflect.ownKeys(withoutUndefined)).toEqual(['keep', symbolKey]);
  await expect(withoutUndefined.keep).toBe(0);
  await expect(Reflect.get(withoutUndefined, symbolKey)).toBe('symbol');
  await expect(() => omitUndefined([])).toThrow(TypeError);
  await expect(() => omitUndefined(new Map())).toThrow(TypeError);

  await expect(orIfEmpty(undefined, 'fallback')).toBe('fallback');
  await expect(orIfEmpty(null, 'fallback')).toBe('fallback');
  await expect(orIfEmpty('', 'fallback')).toBe('fallback');
  await expect(orIfEmpty('value', 'fallback')).toBe('value');
};

const assertUnicodeUtilities = async () => {
  await expect(removeSupplementaryPlaneCharacters('A😀B')).toBe('AB');
  await expect(removeSupplementaryPlaneCharacters('\uD83D')).toBe('\uD83D');
};

const meta = {
  component: () => <output>Utility edge cases are checked in play.</output>,
  title: 'Utilities/Utility edge cases',
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const CoversUtilityEdgeCases: Story = {
  play: async () => {
    await assertEnumMappings();
    await assertFormEquality();
    await assertObjectUtilities();
    await assertUnicodeUtilities();
  },
};
