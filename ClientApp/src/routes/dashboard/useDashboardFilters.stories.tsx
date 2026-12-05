import preview from '../../../../.storybook/preview';
import { useEffect, useState } from 'react';
import { expect, fn, waitFor } from 'storybook/test';
import type { AccountDetails } from '../../authentication/accountContext';
import { useDashboardFilters } from './useDashboardFilters';
import { BranchSelectionModalMode } from '../../components/modals/BranchSelectorModal/enums';

const accountDetailsFor = (
  defaultOrganisationId: number | undefined,
  searchText?: string,
  currentPage?: number,
): AccountDetails => ({
  organisation: 'Storybook Organisation',
  trading: 'Storybook Trading',
  branch: 'Storybook Branch',
  homeAccountId: 'storybook-account',
  userAcceptedTermsOfUse: true,
  accountCreationCompleted: true,
  accountContactCompleted: true,
  currentTermsVersion: '1',
  organisationIsCompleted: true,
  isDefaultOrganisation: true,
  showBranchSelector: false,
  defaultOrganisationId,
  userProfile: searchText
    ? {
        testingCalibrationDashboard: {
          filterSearchText: searchText,
          ...(currentPage === undefined
            ? {}
            : { filterCurrentPage: currentPage }),
        },
      }
    : undefined,
});

const profileSync = fn();

interface DashboardFilterHarnessProps {
  branchSelectionModalMode: BranchSelectionModalMode | undefined;
  defaultOrganisationId: number | undefined;
}

const DashboardFilterHarness = ({
  branchSelectionModalMode,
  defaultOrganisationId,
}: DashboardFilterHarnessProps) => {
  const [accountDetails, setAccountDetails] = useState(() =>
    accountDetailsFor(defaultOrganisationId),
  );
  const filters = useDashboardFilters({
    accountDetails,
    accountDispatch: null,
    branchSelectionModalMode,
  });
  useEffect(() => {
    profileSync();
  }, [accountDetails.userProfile]);

  return (
    <div>
      <button
        type='button'
        onClick={() => {
          filters.changePage(2);
        }}
      >
        Change page
      </button>
      <button
        type='button'
        onClick={() => {
          setAccountDetails(accountDetailsFor(defaultOrganisationId, 'first'));
        }}
      >
        Load profile
      </button>
      <button
        type='button'
        onClick={() => {
          setAccountDetails(
            accountDetailsFor(defaultOrganisationId, 'second', 3),
          );
        }}
      >
        Refresh profile
      </button>
      <output aria-label='Current page'>{filters.currentPage}</output>
      <output>{filters.stableFilters.filterSearchText ?? 'Waiting'}</output>
    </div>
  );
};

const DefaultDashboardFilterHarness = () => (
  <DashboardFilterHarness
    branchSelectionModalMode={BranchSelectionModalMode.SelectAndEditOrg}
    defaultOrganisationId={1}
  />
);

const meta = preview.meta({ component: DefaultDashboardFilterHarness });

export const AppliesDelayedProfileAndBranchReset = meta.story({
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Change page' }));
    await expect(canvas.getByLabelText('Current page')).toHaveTextContent('2');
    await userEvent.click(canvas.getByRole('button', { name: 'Load profile' }));
    await canvas.findByText('first');
    await userEvent.click(
      canvas.getByRole('button', { name: 'Refresh profile' }),
    );
    await waitFor(async () => {
      await expect(profileSync).toHaveBeenCalledTimes(3);
    });
    await expect(canvas.getByLabelText('Current page')).toHaveTextContent('3');
  },
});

export const UsesBranchResetKeyDefaults = meta.story({
  render: () => (
    <DashboardFilterHarness
      branchSelectionModalMode={undefined}
      defaultOrganisationId={undefined}
    />
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Load profile' }));
    await canvas.findByText('first');
  },
});
