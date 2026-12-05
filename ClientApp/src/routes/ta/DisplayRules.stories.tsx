import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';
import {
  PatternApprovalRequiredValueOptions,
  PatternApprovalRequiredValues,
} from '../../api/web-api-client';
import { DisplayRules } from './displayRules';

const assertDisplayRules = async () => {
  const oimlOption = PatternApprovalRequiredValueOptions.OIMLCertificate;
  await expect(DisplayRules.isOIMLHiddenP({})).toBe(true);
  await expect(DisplayRules.isOIMLHiddenP({ newSubOptions: [] })).toBe(true);
  await expect(
    DisplayRules.isOIMLHiddenP({ newSubOptions: [oimlOption] }),
  ).toBe(true);
  await expect(
    DisplayRules.isOIMLHiddenP({
      newSubOptions: [oimlOption],
      instrumentCategory: 'category',
      instrumentType: 'type',
      instrumentTypeContent: [
        {
          instrumentCategoryId: 'category',
          instrumentTypeId: 'type',
          eligibleForOiml: true,
        },
      ],
    }),
  ).toBe(true);
  await expect(
    DisplayRules.isOIMLHiddenP({
      newSubOptions: [oimlOption],
      instrumentCategory: 'category',
      instrumentType: 'type',
      instrumentTypeContent: [
        {
          instrumentCategoryId: 'category',
          instrumentTypeId: 'type',
          eligibleForOiml: false,
        },
      ],
    }),
  ).toBe(false);

  await expect(DisplayRules.isApplOtherHiddenP({})).toBe(true);
  await expect(
    DisplayRules.isApplOtherHiddenP({
      patternApprovalType: PatternApprovalRequiredValues.OtherApproval,
    }),
  ).toBe(false);
  await expect(DisplayRules.isVariationHiddenP({})).toBe(true);
  await expect(
    DisplayRules.isVariationHiddenP({
      patternApprovalType: PatternApprovalRequiredValues.Variation,
    }),
  ).toBe(false);
  await expect(DisplayRules.isNewCertificateHiddenP({})).toBe(true);
  await expect(
    DisplayRules.isNewCertificateHiddenP({
      patternApprovalType: PatternApprovalRequiredValues.NewCertificate,
    }),
  ).toBe(false);

  await expect(DisplayRules.isApplNewInstrumentHiddenP({})).toBe(true);
  await expect(
    DisplayRules.isApplNewInstrumentHiddenP({
      patternApprovalType: PatternApprovalRequiredValues.NewCertificate,
    }),
  ).toBe(true);
  await expect(
    DisplayRules.isApplNewInstrumentHiddenP({
      patternApprovalType: PatternApprovalRequiredValues.NewCertificate,
      instrumentCategory: 'category',
    }),
  ).toBe(false);
  await expect(
    DisplayRules.isApplNewInstrumentHiddenP({
      patternApprovalType: PatternApprovalRequiredValues.NewCertificate,
      instrumentType: 'type',
    }),
  ).toBe(false);

  await expect(DisplayRules.isOIMLHidden({})).toBe(true);
  await expect(DisplayRules.isOIMLHidden({ newSubOptions: [] })).toBe(true);
  await expect(DisplayRules.isOIMLHidden({ newSubOptions: [oimlOption] })).toBe(
    false,
  );
  await expect(
    DisplayRules.isApplOtherHidden({
      patternApprovalType: PatternApprovalRequiredValues.OtherApproval,
    }),
  ).toBe(false);
  await expect(
    DisplayRules.isVariationHidden({
      patternApprovalType: PatternApprovalRequiredValues.Variation,
    }),
  ).toBe(false);
  await expect(
    DisplayRules.isNewCertificateHidden({
      patternApprovalType: PatternApprovalRequiredValues.NewCertificate,
    }),
  ).toBe(false);
  await expect(DisplayRules.defaultIsHidden).toBe(true);
};

const meta = {
  component: () => (
    <output>Type approval display rules are checked in play.</output>
  ),
  title: 'Routes/Type Approval/Display rules',
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const CoversDisplayRules: Story = {
  play: assertDisplayRules,
};
