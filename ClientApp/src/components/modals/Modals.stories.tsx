import preview from '../../../../.storybook/preview';
import { useState } from 'react';
import { expect, fn, userEvent, within, screen, waitFor } from 'storybook/test';
import { http, HttpResponse } from 'msw/http';
import BranchSelectorModal from './BranchSelectorModal';
import { useSaveBranchSelection } from './BranchSelectorModal/useSaveBranchSelection';
import RFQDeleteModal from './RFQDeleteModal';
import { ApplicationType } from '../../api/web-api-client';
import type {
  AccountDispatchContextValue,
  AccountStateContextValue,
} from '../../authentication/accountContext';
import { NotificationSeverity } from '../../storage/types';
import {
  clearBranchModalNotification,
  setBranchModalNotification,
} from '../../storage/notification';
import { BranchSelectionModalMode } from './BranchSelectorModal/enums';
import {
  applyAccountDispatchUpdates,
  finaliseAccountCreation,
  hasDefaultOrganisationId,
  setNotification,
  showBranchModalMessage,
  toSortableText,
} from './BranchSelectorModal/branchSelectorHelpers';
import {
  BranchSelectorHost,
  DeleteConfirmationDemo,
  RfqDeleteHost,
  SaveAndExitDemo,
} from '../../storybook/modalsStoryDemos';
import {
  branchSelectorPortal,
  createBranchSelectorFetch,
  expectEscapeLeavesOpen,
  findBranchRadios,
  findVisibleDialog,
  mockAccountDetails,
  modalsMetaOptions,
  observed,
  rfqDeletePortal,
} from '../../storybook/modalsStoryHelpers';

const meta = preview.meta({
  title: 'Modals',
  component: BranchSelectorModal,
  decorators: modalsMetaOptions.decorators,
  beforeEach: () => modalsMetaOptions.beforeEach(),
  parameters: {
    ...modalsMetaOptions.parameters,
    docs: {
      description: {
        component:
          'Demonstrates confirmation, branch selection, and quote deletion modals, including keyboard behavior and focus restoration.',
      },
    },
  },
});

const branchLookupData = [
  {
    organisationId: 1,
    name: 'ACME Corporation',
    businessListName: 'ACME Sydney Office',
    businessOrTradingName: 'ACME Corporation',
    branchOrLocationName: 'Sydney Office',
    abn: '00000000001',
    crmGuid: 'guid-001',
    streetAddress: {
      suburb: 'Sydney',
      state: 'NSW',
      postcode: '2000',
      streetLine1: '1 Example Street',
    },
  },
  {
    organisationId: 2,
    name: 'ACME Corporation',
    businessListName: 'ACME Melbourne Branch',
    businessOrTradingName: 'ACME Corporation',
    branchOrLocationName: 'Melbourne Branch',
    abn: '00000000001',
    crmGuid: 'guid-002',
    streetAddress: {
      suburb: 'Melbourne',
      state: 'VIC',
      postcode: '3000',
      streetLine1: '2 Example Street',
    },
  },
];

type BranchStoryAccountDetails = Omit<
  Partial<typeof mockAccountDetails>,
  'defaultOrganisationId' | 'organisationCRMGuid'
> & {
  defaultOrganisationId?: number | undefined;
  organisationCRMGuid?: string | undefined;
};

const openBranchSelectorPortal = (
  accountDetails: BranchStoryAccountDetails = mockAccountDetails,
) => ({
  accountDetails,
  initialEntries: ['/branches'],
  modalState: {
    showBranchSelector: true,
    showRFQDeleteModal: false,
    branchSelectionModalMode: BranchSelectionModalMode.SelectAndEditOrg,
  },
});

const reloadRfqPage = fn();

const RfqSaveProbe = () => {
  const [status, setStatus] = useState('Ready');
  const { isSaving, onContinueBranchSelectorModal } = useSaveBranchSelection(
    {
      selectedBranch: 1,
      selectedOrganisation: 'ACME Corporation',
      selectedTradingName: 'ACME Corporation',
      selectedBranchName: 'Sydney Office',
      selectedABN: '00000000001',
      selectedCRMGuid: 'guid-001',
    },
    () => undefined,
    {
      reload: () => {
        reloadRfqPage();
        setStatus('RFQ branch saved');
      },
    },
  );

  return (
    <>
      <button
        type='button'
        disabled={isSaving}
        onClick={() => void onContinueBranchSelectorModal()}
      >
        Save RFQ branch
      </button>
      <output>{status}</output>
    </>
  );
};

export const ConfirmationOpen = meta.story({
  parameters: { docs: { story: { inline: false } } },
  render: () => <DeleteConfirmationDemo />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    // Modal renders via React Bootstrap portal into document.body — use screen
    const dialog = await findVisibleDialog(/delete this request\?/iu);

    await expect(
      within(dialog).getByRole('button', { name: /yes, delete/iu }),
    ).toBeInTheDocument();
    await expect(
      within(dialog).getByRole('button', { name: /^cancel$/iu }),
    ).toBeInTheDocument();
    // Button is still in the canvas
    await expect(
      canvas.getByRole('button', { name: 'Open confirmation' }),
    ).toBeInTheDocument();

    // SB-018: clicking No closes the modal
    await userEvent.click(
      within(dialog).getByRole('button', { name: /^cancel$/iu }),
    );
    await waitFor(() =>
      expect(
        screen.queryByRole('dialog', { name: /delete this request\?/iu }),
      ).not.toBeInTheDocument(),
    );
  },
});

export const ConfirmationClosed = meta.story({
  render: () => <SaveAndExitDemo />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const openButton = await canvas.findByRole('button', {
      name: 'Open confirmation modal',
    });

    await expect(openButton).toHaveAccessibleName('Open confirmation modal');

    await userEvent.click(openButton);
    // Modal renders via React Bootstrap portal into document.body — use screen
    const dialog = await findVisibleDialog(/save and exit\?/iu);

    await expect(within(dialog).getByText(/saved as a draft/iu)).toBeVisible();
    await expect(
      within(dialog).getByRole('button', { name: /save and exit/iu }),
    ).toBeInTheDocument();
    await expect(
      within(dialog).getByRole('button', { name: /continue editing/iu }),
    ).toBeInTheDocument();

    // keyboard={false}: Escape must not dismiss the modal
    await userEvent.keyboard('{Escape}');

    await expect(dialog).toBeVisible();
    await expect(canvas.getByRole('status')).toHaveTextContent(
      'No choice made',
    );

    // Cancel path: closes, reports the choice and returns focus to the trigger
    await userEvent.click(
      within(dialog).getByRole('button', { name: /continue editing/iu }),
    );
    await waitFor(() =>
      expect(
        screen.queryByRole('dialog', { name: /save and exit\?/iu }),
      ).not.toBeInTheDocument(),
    );

    await expect(canvas.getByRole('status')).toHaveTextContent(
      'Chose to continue editing',
    );

    await waitFor(() => expect(openButton).toHaveFocus());

    // Confirm path: closes and reports the confirmed choice
    await userEvent.click(openButton);
    const reopened = await screen.findByRole('dialog', {
      name: /save and exit\?/iu,
    });
    await userEvent.click(
      within(reopened).getByRole('button', { name: /^save and exit$/iu }),
    );
    await waitFor(() =>
      expect(
        screen.queryByRole('dialog', { name: /save and exit\?/iu }),
      ).not.toBeInTheDocument(),
    );

    await expect(canvas.getByRole('status')).toHaveTextContent(
      'Saved draft and exited',
    );

    await waitFor(() => expect(openButton).toHaveFocus());
  },
});

export const BranchSelectorSelectAndEdit = meta.story({
  parameters: {
    docs: { story: { inline: false } },
    portal: {
      accountDetails: mockAccountDetails,
      fetch: createBranchSelectorFetch(),
      modalState: {
        showBranchSelector: true,
        showRFQDeleteModal: false,
        branchSelectionModalMode: BranchSelectionModalMode.SelectAndEditOrg,
      },
    },
  },
  render: () => <BranchSelectorModal />,
  play: async () => {
    const dialog = await findVisibleDialog(/manage your branch or location/iu);

    await expect(
      within(dialog).getByText(/branches or locations are available/iu),
    ).toBeVisible();

    const { selectedBranch, alternateBranch } = await findBranchRadios(dialog);

    await expect(selectedBranch).toBeChecked();
    await expect(alternateBranch).not.toBeChecked();
    await expect(
      within(dialog).getByRole('link', { name: /add branch or location/iu }),
    ).toBeVisible();

    const editLinks = within(dialog).getAllByRole('link', {
      name: /edit details for this branch\/location/iu,
    });

    await expect(editLinks).toHaveLength(2);

    await userEvent.click(alternateBranch);
    await waitFor(async () => {
      await expect(alternateBranch).toBeChecked();
      await expect(selectedBranch).not.toBeChecked();
    });

    await userEvent.click(selectedBranch);
    await waitFor(async () => {
      await expect(selectedBranch).toBeChecked();
      await expect(alternateBranch).not.toBeChecked();
    });
  },
});

export const BranchSelectorRFQMode = meta.story({
  parameters: {
    docs: { story: { inline: false } },
    portal: {
      accountDetails: mockAccountDetails,
      fetch: createBranchSelectorFetch(),
      modalState: {
        showBranchSelector: true,
        showRFQDeleteModal: false,
        branchSelectionModalMode: BranchSelectionModalMode.RFQSelectOrg,
        rfqId: 'RFQ-2024-001234',
      },
    },
  },
  render: () => <BranchSelectorModal />,
  play: async () => {
    const dialog = await findVisibleDialog(/change branch\/location/iu);

    await expect(
      within(dialog).getByText(
        /select default branch or location name to manage/iu,
      ),
    ).toBeVisible();

    const { selectedBranch, alternateBranch } = await findBranchRadios(dialog);

    await expect(selectedBranch).toBeChecked();
    await expect(
      within(dialog).queryByRole('link', { name: /add branch or location/iu }),
    ).not.toBeInTheDocument();
    await expect(
      within(dialog).queryByRole('link', {
        name: /edit details for this branch\/location/iu,
      }),
    ).not.toBeInTheDocument();

    await userEvent.click(alternateBranch);
    await waitFor(async () => {
      await expect(alternateBranch).toBeChecked();
      await expect(selectedBranch).not.toBeChecked();
    });
  },
});

export const BranchSelectorUsesFirstBranchWithoutDefault = meta.story({
  parameters: {
    docs: { story: { inline: false } },
    portal: openBranchSelectorPortal({
      defaultOrganisationId: undefined,
      organisationCRMGuid: undefined,
    }),
  },
  beforeEach({ msw }) {
    msw.use(
      http.get('/api/organisations/byabn', () =>
        HttpResponse.json(branchLookupData),
      ),
    );
  },
  render: () => <BranchSelectorModal />,
  play: async () => {
    const dialog = await findVisibleDialog(/manage your branch or location/iu);
    await expect(
      await within(dialog).findByRole('radio', {
        name: /acme sydney office/iu,
      }),
    ).toBeChecked();
  },
});

export const BranchSelectorSortsBranchesBothWays = meta.story({
  parameters: {
    docs: { story: { inline: false } },
    portal: openBranchSelectorPortal(),
  },
  beforeEach({ msw }) {
    msw.use(
      http.get('/api/organisations/byabn', () =>
        HttpResponse.json(branchLookupData),
      ),
    );
  },
  render: () => <BranchSelectorModal />,
  play: async ({ userEvent }) => {
    const dialog = await findVisibleDialog(/manage your branch or location/iu);
    await within(dialog).findByRole('radio', {
      name: /acme sydney office/iu,
    });
    const sortLabel = within(dialog).getByText('Branch/location name');

    await userEvent.click(sortLabel);
    await waitFor(() =>
      expect(within(dialog).getAllByRole('radio')[0]).toHaveAccessibleName(
        /acme melbourne branch/iu,
      ),
    );
    await userEvent.click(sortLabel);
    await waitFor(async () => {
      const branchRadios = within(dialog).getAllByRole('radio');
      await expect(branchRadios[0]).toHaveAccessibleName(
        /acme sydney office/iu,
      );
      await expect(branchRadios[1]).toHaveAccessibleName(
        /acme melbourne branch/iu,
      );
    });
  },
});

export const BranchSelectorShowsLoadErrorForEmptyResponse = meta.story({
  parameters: {
    docs: { story: { inline: false } },
    portal: openBranchSelectorPortal(),
  },
  beforeEach({ msw }) {
    msw.use(http.get('/api/organisations/byabn', () => HttpResponse.json([])));
  },
  render: () => <BranchSelectorModal />,
  play: async () => {
    const dialog = await findVisibleDialog(/manage your branch or location/iu);
    await waitFor(() =>
      expect(within(dialog).getByRole('alert')).toHaveTextContent(
        'Error trying to save default branch/location',
      ),
    );
    await expect(
      within(dialog).getByText(/no branch\/locations available/iu),
    ).toBeVisible();
  },
});

export const BranchSelectorWithoutOrganisationAbnShowsEmptyState = meta.story({
  parameters: {
    docs: { story: { inline: false } },
    portal: openBranchSelectorPortal({ ...mockAccountDetails, abn: '' }),
  },
  render: () => <BranchSelectorModal />,
  play: async () => {
    const dialog = await findVisibleDialog(/manage your branch or location/iu);
    await expect(
      within(dialog).getByText(/no branch\/locations available/iu),
    ).toBeVisible();
  },
});

export const BranchSelectorSaveSelection = meta.story({
  parameters: {
    docs: { story: { inline: false } },
    portal: branchSelectorPortal,
  },
  render: () => <BranchSelectorHost />,
  play: async ({ canvas }) => {
    await userEvent.click(
      await canvas.findByRole('button', { name: 'Manage branch or location' }),
    );
    const dialog = await screen.findByRole('dialog', {
      name: /manage your branch or location/iu,
    });
    await userEvent.click(
      await within(dialog).findByRole('radio', {
        name: /acme melbourne branch/iu,
      }),
    );
    await expectEscapeLeavesOpen(dialog);
    await userEvent.click(
      within(dialog).getByRole('button', { name: /save and continue/iu }),
    );

    await expect(
      await canvas.findByRole('heading', { name: 'Dashboard destination' }),
    ).toBeVisible();
    await expect(observed.current.requests).toEqual([
      {
        method: 'PUT',
        url: '/api/users/set-default-organisation',
        body: { defaultOrganisationId: 2 },
      },
    ]);
    await expect(observed.current.defaultOrganisation).toEqual([
      [2, 'guid-002'],
    ]);
    await expect(observed.current.organisationAndBranch).toEqual([
      ['ACME Corporation', 'ACME Corporation', 'Melbourne Branch'],
    ]);
    await expect(observed.current.branchSelectorVisibility).toEqual([
      true,
      false,
    ]);
  },
});

export const BranchSelectorCannotSaveWithoutAnAccount = meta.story({
  parameters: {
    docs: { story: { inline: false } },
    portal: {
      ...openBranchSelectorPortal(),
      authenticated: false,
      fetch: createBranchSelectorFetch(),
    },
  },
  render: () => <BranchSelectorModal />,
  play: async () => {
    const dialog = await findVisibleDialog(/manage your branch or location/iu);
    await within(dialog).findByRole('radio', {
      name: /acme sydney office/iu,
    });
    await userEvent.click(
      within(dialog).getByRole('button', { name: /save and continue/iu }),
    );
    await expect(dialog).toBeVisible();
    await expect(observed.current.requests).toEqual([]);
  },
});

export const BranchSelectorSaveFailureShowsError = meta.story({
  parameters: {
    docs: { story: { inline: false } },
    portal: openBranchSelectorPortal(),
  },
  beforeEach({ msw }) {
    msw.use(
      http.get('/api/organisations/byabn', () =>
        HttpResponse.json(branchLookupData),
      ),
      http.put('/api/users/set-default-organisation', () =>
        HttpResponse.json({ message: 'Save rejected.' }, { status: 500 }),
      ),
    );
  },
  render: () => <BranchSelectorModal />,
  play: async () => {
    const dialog = await findVisibleDialog(/manage your branch or location/iu);
    await within(dialog).findByRole('radio', {
      name: /acme sydney office/iu,
    });
    await userEvent.click(
      within(dialog).getByRole('button', { name: /save and continue/iu }),
    );
    await waitFor(() =>
      expect(within(dialog).getByRole('alert')).toHaveTextContent(
        'Error trying to save default branch/location',
      ),
    );
  },
});

export const BranchSelectorRfqSaveReloads = meta.story({
  parameters: {
    docs: { story: { inline: false } },
    portal: {
      accountDetails: mockAccountDetails,
      fetch: createBranchSelectorFetch(branchLookupData),
      initialEntries: ['/branches'],
      modalState: {
        showBranchSelector: true,
        showRFQDeleteModal: false,
        branchSelectionModalMode: BranchSelectionModalMode.RFQSelectOrg,
        rfqId: 'RFQ-2024-001234',
      },
    },
  },
  beforeEach: () => reloadRfqPage.mockClear(),
  render: () => <RfqSaveProbe />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(
      canvas.getByRole('button', { name: 'Save RFQ branch' }),
    );
    await expect(await canvas.findByRole('status')).toHaveTextContent(
      'RFQ branch saved',
    );
    await expect(reloadRfqPage).toHaveBeenCalledTimes(1);
    await expect(observed.current.requests[0]).toMatchObject({
      method: 'PUT',
      url: '/api/users/set-default-organisation',
      body: { defaultOrganisationId: 1, rfqId: 'RFQ-2024-001234' },
    });
  },
});

export const BranchSelectorModeMissingDoesNotSubmit = meta.story({
  parameters: {
    docs: { story: { inline: false } },
    portal: {
      accountDetails: mockAccountDetails,
      fetch: createBranchSelectorFetch(branchLookupData),
      initialEntries: ['/branches'],
      destinationRoutes: [
        { path: '/', element: <h1>Dashboard destination</h1> },
      ],
      modalState: {
        showBranchSelector: true,
        showRFQDeleteModal: false,
        branchSelectionModalMode: undefined,
      },
    },
  },
  beforeEach: () => reloadRfqPage.mockClear(),
  render: () => <RfqSaveProbe />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(
      canvas.getByRole('button', { name: 'Save RFQ branch' }),
    );
    await expect(
      await canvas.findByRole('heading', { name: 'Dashboard destination' }),
    ).toBeVisible();
    await expect(observed.current.requests).toEqual([]);
    await expect(reloadRfqPage).not.toHaveBeenCalled();
  },
});

export const BranchSelectorCancelDiscardsSelection = meta.story({
  parameters: {
    docs: { story: { inline: false } },
    portal: branchSelectorPortal,
  },
  render: () => <BranchSelectorHost />,
  play: async ({ canvas }) => {
    const trigger = await canvas.findByRole('button', {
      name: 'Manage branch or location',
    });
    await userEvent.click(trigger);
    const dialog = await screen.findByRole('dialog', {
      name: /manage your branch or location/iu,
    });
    const melbourne = await within(dialog).findByRole('radio', {
      name: /acme melbourne branch/iu,
    });
    await userEvent.click(melbourne);
    await waitFor(() => expect(melbourne).toBeChecked());

    await userEvent.click(
      within(dialog).getByRole('button', { name: /cancel/iu }),
    );
    await waitFor(() =>
      expect(
        screen.queryByRole('dialog', { name: /manage your branch/iu }),
      ).not.toBeInTheDocument(),
    );
    await waitFor(() => expect(trigger).toHaveFocus());

    await expect(observed.current.branchSelectorVisibility).toEqual([
      true,
      false,
    ]);
    await expect(observed.current.requests).toEqual([]);
    await expect(observed.current.defaultOrganisation).toEqual([]);

    // Reopening shows the saved default again, not the discarded selection
    await userEvent.click(trigger);
    const reopened = await screen.findByRole('dialog', {
      name: /manage your branch or location/iu,
    });

    await expect(
      await within(reopened).findByRole('radio', {
        name: 'ACME Sydney Office',
      }),
    ).toBeChecked();
  },
});

export const RFQDeleteConfirmation = meta.story({
  parameters: {
    docs: { story: { inline: false } },
    portal: {
      accountDetails: mockAccountDetails,
      modalState: {
        showBranchSelector: false,
        showRFQDeleteModal: true,
        rfqId: 'RFQ-2024-001234',
      },
    },
  },
  render: () => <RFQDeleteModal />,
  play: async () => {
    // RFQDeleteModal renders via React Bootstrap portal into document.body — use screen
    const dialog = await findVisibleDialog(/confirm deletion/iu);

    await expect(
      within(dialog).getByText(/RFQ-2024-001234/u),
    ).toBeInTheDocument();
    await expect(
      within(dialog).getByRole('button', { name: /^cancel$/iu }),
    ).toBeInTheDocument();
    await expect(
      within(dialog).getByRole('button', { name: /yes, delete/iu }),
    ).toBeInTheDocument();
  },
});

export const RFQDeleteCancelRestoresFocus = meta.story({
  parameters: { portal: rfqDeletePortal },
  render: () => <RfqDeleteHost />,
  play: async ({ canvas }) => {
    const trigger = await canvas.findByRole('button', {
      name: 'Delete draft request',
    });
    await userEvent.click(trigger);
    // RFQDeleteModal renders via React Bootstrap portal into document.body — use screen
    const dialog = await findVisibleDialog(/confirm deletion/iu);

    await expect(
      within(dialog).getByText(/RFQ-2024-001234/u),
    ).toBeInTheDocument();

    await expectEscapeLeavesOpen(dialog);

    await userEvent.click(
      within(dialog).getByRole('button', { name: /^cancel$/iu }),
    );
    await waitFor(() =>
      expect(
        screen.queryByRole('dialog', { name: /confirm deletion/iu }),
      ).not.toBeInTheDocument(),
    );
    await waitFor(() =>
      expect(
        canvas.getByRole('button', { name: 'Delete draft request' }),
      ).toHaveFocus(),
    );

    await expect(observed.current.rfqDeleteVisibility).toEqual([
      [true, 'RFQ-2024-001234'],
      [false, ''],
    ]);
    await expect(observed.current.requests).toEqual([]);
  },
});

export const RFQDeleteConfirmed = meta.story({
  parameters: { portal: rfqDeletePortal },
  render: () => <RfqDeleteHost />,
  play: async ({ canvas }) => {
    await userEvent.click(
      await canvas.findByRole('button', { name: 'Delete draft request' }),
    );
    const dialog = await screen.findByRole('dialog', {
      name: /confirm deletion/iu,
    });
    await userEvent.click(
      within(dialog).getByRole('button', { name: /yes, delete/iu }),
    );

    await expect(
      await canvas.findByRole('heading', { name: 'Dashboard destination' }),
    ).toBeVisible();
    await expect(observed.current.requests).toEqual([
      {
        method: 'PUT',
        url: '/api/application/RFQ-2024-001234/delete',
        body: { applicationType: ApplicationType.QuoteRequest },
      },
    ]);
    await expect(
      globalThis.sessionStorage.getItem('dashboardNotification'),
    ).toContain('The draft request has been successfully deleted');
  },
});

export const BranchSelectorHelperCoverage = meta.story({
  render: () => (
    <>
      {showBranchModalMessage(<span>Branch updated</span>)}
      <span>Branch helper behavior</span>
    </>
  ),
  play: async ({ canvas }) => {
    const calls = {
      defaultOrganisation: [] as [number | undefined, string | undefined][],
      targetOrganisation: [] as [string, string][],
      organisationAndBranch: [] as [string, string, string][],
      completion: 0,
    };
    const dispatch: AccountDispatchContextValue = {
      setAgree: () => undefined,
      setCompleted: () => {
        calls.completion += 1;
      },
      setContactCompleted: () => undefined,
      setDefaultOrganisationId: (id, guid) => {
        calls.defaultOrganisation.push([id, guid]);
      },
      setTargetOrganisation: (abn, name) => {
        calls.targetOrganisation.push([abn, name]);
      },
      setOrganisationAndBranch: (organisation, trading, branch) => {
        calls.organisationAndBranch.push([organisation, trading, branch]);
      },
      setShowBranchSelector: () => undefined,
      setShowRFQSelectModal: () => undefined,
      setUserProfile: () => Promise.resolve(true),
    };
    const completedAccount: AccountStateContextValue = {
      details: { ...mockAccountDetails, showBranchSelector: false },
    };

    await expect(canvas.getByText('Branch updated')).toBeVisible();
    await expect(hasDefaultOrganisationId()).toBe(false);
    await expect(hasDefaultOrganisationId(null)).toBe(false);
    await expect(hasDefaultOrganisationId(0)).toBe(true);
    await expect(toSortableText(undefined)).toBe('');
    await expect(toSortableText('Sydney Office')).toBe('sydney office');
    await expect(setNotification()).toBeNull();
    setBranchModalNotification({
      message: 'Branch selection saved',
      severity: NotificationSeverity.Success,
    });
    await expect(setNotification()).not.toBeNull();
    clearBranchModalNotification();

    applyAccountDispatchUpdates(
      null,
      2,
      'guid-2',
      'ACME',
      undefined,
      undefined,
    );
    applyAccountDispatchUpdates(
      dispatch,
      2,
      'guid-2',
      undefined,
      'ACME',
      'Sydney',
    );
    applyAccountDispatchUpdates(
      dispatch,
      3,
      'guid-3',
      'ACME',
      undefined,
      undefined,
    );
    finaliseAccountCreation(
      null,
      dispatch,
      undefined,
      undefined,
      undefined,
      undefined,
    );
    finaliseAccountCreation(
      completedAccount,
      dispatch,
      3,
      'guid-3',
      'ACME',
      '00000000003',
    );

    await expect(calls.defaultOrganisation).toEqual([
      [2, 'guid-2'],
      [3, 'guid-3'],
      [undefined, undefined],
    ]);
    await expect(calls.organisationAndBranch).toEqual([['ACME', '', '']]);
    await expect(calls.completion).toBe(1);
    await expect(calls.targetOrganisation).toEqual([['', '']]);
  },
});
