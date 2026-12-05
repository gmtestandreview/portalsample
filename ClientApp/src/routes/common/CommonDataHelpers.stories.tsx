import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';
import { AZURE_WAF_SERVER_PREFIX, isWafError } from '../../types/wafError';
import { Guid } from './types';

const assertGuidBehavior = async () => {
  const validValue = '00000000-0000-0000-0000-000000000001';
  const guid = Guid.parse(validValue);
  const generated = Guid.create();

  await expect(Guid.isGuid(validValue)).toBe(true);
  await expect(Guid.isGuid(guid)).toBe(true);
  await expect(Guid.isGuid('invalid')).toBe(false);
  await expect(Guid.isGuid('')).toBe(false);
  await expect(guid.toString()).toBe(validValue);
  await expect(guid.toJSON()).toEqual({ value: validValue });
  await expect(guid.equals(Guid.parse(validValue))).toBe(true);
  await expect(
    guid.equals(Guid.parse('00000000-0000-0000-0000-000000000002')),
  ).toBe(false);
  await expect(guid.isEmpty()).toBe(false);
  await expect(Guid.createEmpty().isEmpty()).toBe(true);
  await expect(Guid.parse('invalid').toString()).toBe(Guid.EMPTY);
  await expect(Guid.validator.test(generated.toString())).toBe(true);
  await expect(Guid.raw()).toMatch(Guid.validator);
  await expect(() => Guid.parse('')).toThrow(TypeError);
};

const assertWafErrorDetection = async () => {
  await expect(isWafError(null)).toBe(false);
  await expect(isWafError('blocked')).toBe(false);
  await expect(isWafError({ headers: null })).toBe(false);
  await expect(isWafError({ headers: [] })).toBe(false);
  await expect(isWafError({ headers: { server: 7 } })).toBe(false);
  await expect(isWafError({ headers: { server: 'nginx' } })).toBe(false);
  await expect(
    isWafError({ headers: { server: `${AZURE_WAF_SERVER_PREFIX}/v2` } }),
  ).toBe(true);
};

const meta = {
  component: () => <output>Common data helpers are checked in play.</output>,
  title: 'Routes/Common/Data helpers',
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const CoversCommonDataHelpers: Story = {
  play: async () => {
    await assertGuidBehavior();
    await assertWafErrorDetection();
  },
};
