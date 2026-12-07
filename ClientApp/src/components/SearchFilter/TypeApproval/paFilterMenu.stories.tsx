import preview from '../../../../../.storybook/preview';
import { within, expect, userEvent, fn, screen } from 'storybook/test';
import type { PatternApprovalDashboardDto } from '../../../api/web-api-client';
import { withPortalProviders } from '../../../storybook/storybookHarness';
import PaFilterMenu from './paFilterMenu';

/**
 * `PaFilterMenu` is the pattern-approval dashboard filter dropdown. It mirrors the
 * testing/calibration `FilterMenu` but exposes PA-specific status options (On hold,
 * In progress, Completed) and persists selections to the pattern-approval slice of
 * the user profile.
 */
const initialFilters: PatternApprovalDashboardDto = {
  filterStatusType: 'allStatuses',
  filterYearType: 'allYears',
  filterSortOrder: 'descending',
  filtersChanged: false,
  filterCurrentPage: 1,
  filterActiveTab: 'requests',
  filterSearchText: '',
};

const meta = preview.meta({
  title: 'Components/SearchFilter/TypeApproval/PaFilterMenu',
  component: PaFilterMenu,
  decorators: [withPortalProviders],
  parameters: {
    layout: 'padded',
    portal: {
      authenticated: true,
    },
  },
  args: {
    initialFilters,
    setInitialFilters: fn(),
    setCurrentPage: fn(),
  },
});

export const Closed = meta.story({
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await expect(
      canvas.getByRole('button', { name: /filters/i }),
    ).toBeVisible();
  },
});

export const Opened = meta.story({
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const user = userEvent.setup();
    await user.click(canvas.getByRole('button', { name: /filters/i }));

    await expect(
      await screen.findByText('In progress - with NMI'),
    ).toBeVisible();
  },
});

const setPatternApprovalProfile = fn().mockResolvedValue(true);

export const ResetAppliedFilters = meta.story({
  args: {
    initialFilters: {
      ...initialFilters,
      filterStatusType: 'InProgress',
      filterYearType: 'withintwoyears',
      filterSortOrder: 'ascending',
      filtersChanged: true,
      filterCurrentPage: 4,
      filterSearchText: 'Balance',
    },
    setInitialFilters: fn(),
    setCurrentPage: fn(),
  },
  parameters: {
    portal: { accountDispatch: { setUserProfile: setPatternApprovalProfile } },
  },
  play: async ({ args, canvas, userEvent }) => {
    const toggle = canvas.getByRole('button', { name: /filters/i });
    await expect(toggle).toHaveAccessibleName('Filters, 3 applied');
    await expect(toggle).toHaveTextContent('3');
    await userEvent.click(toggle);
    await userEvent.click(await screen.findByRole('button', { name: 'Reset' }));

    const reset = {
      filterStatusType: 'allStatuses',
      filterYearType: 'allYears',
      filtersChanged: false,
      filterCurrentPage: 1,
      filterActiveTab: 'requests',
      filterSearchText: 'Balance',
    };
    await expect(args.setCurrentPage).toHaveBeenCalledTimes(1);
    await expect(args.setCurrentPage).toHaveBeenCalledWith(1);
    await expect(args.setInitialFilters).toHaveBeenCalledTimes(1);
    await expect(args.setInitialFilters).toHaveBeenCalledWith(reset);
    await expect(setPatternApprovalProfile).toHaveBeenCalledTimes(1);
    await expect(setPatternApprovalProfile).toHaveBeenCalledWith({
      patternApprovalDashboard: reset,
    });
    await expect(toggle).toHaveAttribute('aria-expanded', 'false');
  },
});
