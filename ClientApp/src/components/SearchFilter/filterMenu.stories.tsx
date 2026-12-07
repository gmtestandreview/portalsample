import preview from '../../../../.storybook/preview';
import { expect, fn, screen } from 'storybook/test';
import {
  defaultUserProfile,
  withPortalProviders,
} from '../../storybook/storybookHarness';
import { StatusEnumDto } from '../../api/web-api-client';
import FilterMenu from './filterMenu';
import { DashboardTab } from './types';

/**
 * `FilterMenu` is the testing/calibration dashboard filter dropdown. Its toggle shows
 * a count badge when non-default filters are applied; opening it reveals a form
 * with status/year radio groups and Reset/Cancel/Show-results actions. It reads the
 * account dispatch context to persist the chosen filters to the user profile.
 */
const meta = preview.meta({
  component: FilterMenu,
  decorators: [withPortalProviders],
  parameters: {
    layout: 'padded',
    portal: {
      authenticated: true,
    },
  },
  args: {
    initialFilters: defaultUserProfile,
    setInitialFilters: fn(),
    setCurrentPage: fn(),
  },
});

export const Closed = meta.story({
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole('button', { name: /filters/i }),
    ).toBeVisible();
  },
});

export const Opened = meta.story({
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: /filters/i }));

    // The radio groups render once the menu is open.
    await expect(await screen.findByText('Show results')).toBeVisible();
    await expect(screen.getByText('Quote offer is available')).toBeVisible();
  },
});

export const WithAppliedFilters = meta.story({
  args: {
    initialFilters: {
      ...defaultUserProfile,
      filterStatusType: 'QuoteAvailable',
      filtersChanged: true,
    },
  },
  play: async ({ canvas }) => {
    // Applied-filter count badge surfaces a non-zero value.
    await expect(canvas.getByText('1')).toBeVisible();
  },
});

const setTestingProfile = fn().mockResolvedValue(true);

export const ApplyStatusAndYear = meta.story({
  args: {
    initialFilters: {
      filterActiveTab: DashboardTab.Requests,
      filterCurrentPage: 3,
      filterSearchText: 'Fluke',
      filterYearType: 'allYears',
      filterStatusType: 'allStatuses',
      filterSortOrder: 'descending',
    },
    setInitialFilters: fn(),
    setCurrentPage: fn(),
  },
  parameters: {
    portal: { accountDispatch: { setUserProfile: setTestingProfile } },
  },
  play: async ({ args, canvas, userEvent }) => {
    const toggle = canvas.getByRole('button', { name: /filters/i });
    await userEvent.click(toggle);
    await userEvent.click(
      await screen.findByRole('radio', { name: 'Quote offer is available' }),
    );
    await userEvent.click(
      screen.getByRole('radio', { name: 'Current year - 2025' }),
    );
    await userEvent.click(screen.getByRole('button', { name: 'Show results' }));

    const applied = {
      ...args.initialFilters,
      filterStatusType: StatusEnumDto.QuoteAvailable,
      filterYearType: '2025',
      filterCurrentPage: 1,
      filtersChanged: true,
    };
    await expect(args.setCurrentPage).toHaveBeenCalledTimes(1);
    await expect(args.setCurrentPage).toHaveBeenCalledWith(1);
    await expect(args.setInitialFilters).toHaveBeenCalledTimes(1);
    await expect(args.setInitialFilters).toHaveBeenCalledWith(applied);
    await expect(setTestingProfile).toHaveBeenCalledTimes(1);
    await expect(setTestingProfile).toHaveBeenCalledWith({
      testingCalibrationDashboard: applied,
    });
    await expect(toggle).toHaveAttribute('aria-expanded', 'false');
  },
});

export const DismissUnsavedChanges = meta.story({
  args: {
    initialFilters: { filterStatusType: 'allStatuses' },
    setInitialFilters: fn(),
  },
  play: async ({ args, canvas, userEvent }) => {
    const toggle = canvas.getByRole('button', { name: /filters/i });
    await userEvent.click(toggle);
    await userEvent.click(
      await screen.findByRole('radio', { name: 'Quote offer is available' }),
    );
    await userEvent.click(screen.getByRole('button', { name: 'Cancel' }));
    await expect(toggle).toHaveAttribute('aria-expanded', 'false');

    await userEvent.click(toggle);
    await expect(
      await screen.findByRole('radio', { name: 'Show all statuses' }),
    ).toBeChecked();
    await userEvent.click(toggle);
    await expect(toggle).toHaveAttribute('aria-expanded', 'false');
    await expect(args.setInitialFilters).not.toHaveBeenCalled();
  },
});

export const ApplyFromDefaults = meta.story({
  args: {
    initialFilters: undefined,
    setInitialFilters: fn(),
    setCurrentPage: fn(),
  },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: /filters/i }));
    await userEvent.click(
      await screen.findByRole('button', { name: 'Show results' }),
    );

    await expect(args.setInitialFilters).toHaveBeenCalledTimes(1);
    await expect(args.setInitialFilters).toHaveBeenCalledWith({
      filterStatusType: 'allStatuses',
      filterYearType: 'allYears',
      filterSortOrder: 'descending',
      filtersChanged: false,
      filterCurrentPage: 1,
      filterActiveTab: undefined,
      filterSearchText: undefined,
    });
  },
});
