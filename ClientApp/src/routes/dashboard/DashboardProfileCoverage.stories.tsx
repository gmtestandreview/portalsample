import preview from '../../../../.storybook/preview';
import { expect, fn, waitFor } from 'storybook/test';
import type {
  PatternApprovalDashboardDto,
  UserProfileDto,
} from '../../api/web-api-client';
import { withPortalProviders } from '../../storybook/storybookHarness';
import useDashboardTaProfile from './useDashboardTaProfile';

const profile: PatternApprovalDashboardDto = {
  filterYearType: 'allYears',
  filterStatusType: 'allStatuses',
  filterSortOrder: 'descending',
  filtersChanged: false,
  filterCurrentPage: 2,
  filterActiveTab: 'Drafts',
  filterSearchText: 'calibration',
};

const saveProfile = fn<
  (profile: UserProfileDto | undefined) => Promise<boolean>
>(() => Promise.resolve(true));

const ProfileActions = () => {
  const { saveUserProfile, saveUserProfileDebounced } = useDashboardTaProfile();

  return (
    <>
      <button
        type='button'
        onClick={() => {
          saveUserProfile(profile);
        }}
      >
        Save profile
      </button>
      <button
        type='button'
        onClick={() => {
          saveUserProfileDebounced(profile);
        }}
      >
        Save profile after changes
      </button>
    </>
  );
};

const meta = preview.meta({
  component: ProfileActions,
  decorators: [withPortalProviders],
});

export const SavesProfileAndDebouncesRepeatedUpdates = meta.story({
  parameters: {
    portal: { accountDispatch: { setUserProfile: saveProfile } },
  },
  beforeEach: () => {
    saveProfile.mockClear();
    saveProfile.mockResolvedValue(true);
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Save profile' }));
    await waitFor(async () => {
      await expect(saveProfile.mock.calls).toEqual([
        [
          {
            patternApprovalDashboard: profile,
          },
        ],
      ]);
    });

    saveProfile.mockClear();
    await userEvent.click(
      canvas.getByRole('button', { name: 'Save profile after changes' }),
    );
    await userEvent.click(
      canvas.getByRole('button', { name: 'Save profile after changes' }),
    );
    await waitFor(async () => {
      await expect(saveProfile.mock.calls).toEqual([
        [
          {
            patternApprovalDashboard: profile,
          },
        ],
      ]);
    });
  },
});

export const HandlesRejectedProfileSave = meta.story({
  parameters: {
    portal: { accountDispatch: { setUserProfile: saveProfile } },
  },
  beforeEach: () => {
    saveProfile.mockClear();
    saveProfile.mockRejectedValue(new Error('Profile save failed.'));
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Save profile' }));
    await waitFor(async () => {
      await expect(saveProfile.mock.calls).toEqual([
        [
          {
            patternApprovalDashboard: profile,
          },
        ],
      ]);
    });
    await expect(
      canvas.getByRole('button', { name: 'Save profile' }),
    ).toBeVisible();
  },
});
