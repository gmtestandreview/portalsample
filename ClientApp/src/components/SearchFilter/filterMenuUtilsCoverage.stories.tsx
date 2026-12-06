import preview from '../../../../.storybook/preview';
import { expect, fn } from 'storybook/test';
import {
  buildAppliedFilterProfile,
  buildDefaultFilterProfile,
  countChangedFilters,
} from './filterMenuUtils';

const meta = preview.meta({
  component: () => <output>Filter profile helpers.</output>,
  tags: ['!autodocs'],
});

export const CoversDefaultAndAppliedProfiles = meta.story({
  play: async () => {
    const setCurrentPage = fn();
    await expect(countChangedFilters(undefined)).toBe(0);
    await expect(countChangedFilters({ filterStatusType: '' })).toBe(0);
    await expect(
      countChangedFilters({ filterStatusType: 'custom-status' }),
    ).toBe(1);
    await expect(
      buildAppliedFilterProfile(
        { filterStatusType: 'custom-status', filterYearType: '2025' },
        { filterActiveTab: 'requests', filterSearchText: 'balance' },
        setCurrentPage,
      ),
    ).toMatchObject({
      filterActiveTab: 'requests',
      filterSearchText: 'balance',
      filterCurrentPage: 1,
      filtersChanged: true,
    });
    await expect(buildDefaultFilterProfile(undefined, setCurrentPage)).toEqual(
      expect.objectContaining({ filterCurrentPage: 1 }),
    );
    await expect(setCurrentPage).toHaveBeenCalledTimes(2);
  },
});
