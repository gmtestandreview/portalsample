import preview from '../../../../.storybook/preview';
import { http, HttpResponse } from 'msw/http';
import { expect, fn, screen, waitFor, within } from 'storybook/test';
import type { PatternApprovalDashboardDetailsDto } from '../../api/web-api-client';
import { PaDashboardItemStatus } from '../../routes/common/enums';
import { DashboardTab } from '../SearchFilter/types';
import { withPortalProviders } from '../../storybook/storybookHarness';
import PaRequestItem, { type PaRequestItemProps } from './paRequestItem';
import { useLocation } from 'react-router';

/**
 * `PaRequestItem` is the dashboard card for a single pattern/type-approval (PA)
 * application. It renders the application heading, a status pill, and a contextual
 * actions menu whose entries depend on the application's status (e.g. drafts expose
 * Resume/Delete, submitted applications expose View details/Messages).
 */
const draftRequest: PatternApprovalDashboardDetailsDto = {
  referenceId: 'PA-2024-0001',
  portalReferenceId: 'P-0001',
  title: 'Non-automatic weighing instrument',
  status: PaDashboardItemStatus.PaDraft,
  statusDetail: 'Draft',
  summary: 'Pattern approval for a benchtop precision balance.',
  appliedFor: 'Class II',
  assessedAs: '',
  lastUpdated: '2024-03-28T09:00:00Z',
  unreadMessageCount: 0,
};

const submittedRequest: PatternApprovalDashboardDetailsDto = {
  ...draftRequest,
  referenceId: 'PA-2024-0002',
  portalReferenceId: 'P-0002',
  title: 'Fuel dispenser flow meter',
  status: PaDashboardItemStatus.PaSubmitted,
  statusDetail: 'Submitted',
  unreadMessageCount: 3,
};

const LocationObservedPaRequestItem = (props: Readonly<PaRequestItemProps>) => {
  const { pathname, search } = useLocation();
  return (
    <>
      <output>{pathname + search}</output>
      <PaRequestItem {...props} />
    </>
  );
};

const meta = preview.meta({
  title: 'Components/RequestList/PaRequestItem',
  component: PaRequestItem,
  decorators: [withPortalProviders],
  parameters: {
    layout: 'padded',
    portal: {
      authenticated: true,
      initialEntries: ['/dashboard-ta'],
    },
  },
  args: {
    request: draftRequest,
    tab: DashboardTab.Drafts,
    setDeleteSuccess: fn(),
  },
});

export const DraftApplication = meta.story({
  render: (args) => <LocationObservedPaRequestItem {...args} />,
  play: async ({ canvas, userEvent }) => {
    await expect(
      canvas.getByRole('heading', {
        name: /non-automatic weighing instrument/i,
      }),
    ).toBeVisible();
    // Draft status appears in the pill (and status detail) after mount.
    await expect((await canvas.findAllByText('Draft'))[0]).toBeVisible();
    await userEvent.click(canvas.getByRole('button', { name: /actions/i }));
    await expect(
      screen.getByRole('menuitem', { name: 'Resume application' }),
    ).toBeVisible();
    await userEvent.click(
      screen.getByRole('menuitem', { name: 'Resume application' }),
    );
    await waitFor(() => expect(canvas.getByText('/ta/P-0001')).toBeVisible());
    await userEvent.click(
      canvas.getByTestId('RefId-P-0001-resume-appl-button'),
    );
    await waitFor(() => expect(canvas.getByText('/ta/P-0001')).toBeVisible());
    await userEvent.click(canvas.getByRole('button', { name: /actions/i }));
    await userEvent.click(
      screen.getByRole('menuitem', { name: 'Delete application' }),
    );
    const page = within(document.body);
    await waitFor(() =>
      expect(
        page.getByRole('heading', { name: 'Confirm deletion' }),
      ).toBeVisible(),
    );
    await userEvent.click(page.getByRole('button', { name: 'Cancel' }));
    await waitFor(() =>
      expect(
        page.queryByRole('heading', { name: 'Confirm deletion' }),
      ).not.toBeInTheDocument(),
    );
  },
});

export const SubmittedApplication = meta.story({
  args: {
    request: submittedRequest,
    tab: DashboardTab.Requests,
  },
  render: (args) => <LocationObservedPaRequestItem {...args} />,
  play: async ({ canvas, userEvent }) => {
    await expect(
      canvas.getByRole('heading', { name: /fuel dispenser flow meter/i }),
    ).toBeVisible();
    await expect((await canvas.findAllByText('Submitted'))[0]).toBeVisible();
    await userEvent.click(canvas.getByRole('button', { name: /actions/i }));
    await expect(
      screen.getByRole('menuitem', { name: 'View application details' }),
    ).toBeVisible();
    await expect(
      screen.getByRole('menuitem', { name: 'View messages' }),
    ).toBeVisible();
    await userEvent.click(
      screen.getByRole('menuitem', { name: 'View application details' }),
    );
    await waitFor(() =>
      expect(canvas.getByText('/ta/P-0002/manage')).toBeVisible(),
    );
    await userEvent.click(canvas.getByRole('button', { name: /actions/i }));
    await userEvent.click(
      screen.getByRole('menuitem', { name: 'View messages' }),
    );
    await waitFor(() =>
      expect(canvas.getByText('/ta/P-0002/manage?tab=messages')).toBeVisible(),
    );
    await userEvent.click(canvas.getByRole('button', { name: /actions/i }));
    await userEvent.click(
      screen.getByRole('menuitem', { name: 'View application details' }),
    );
    await waitFor(() =>
      expect(canvas.getByText('/ta/P-0002/manage')).toBeVisible(),
    );
    await userEvent.click(canvas.getByTitle('3 unread messages'));
    await waitFor(() =>
      expect(canvas.getByText('/ta/P-0002/manage?tab=messages')).toBeVisible(),
    );
  },
});

export const ApplicationStatusMatrix = meta.story({
  render: () => (
    <>
      {[
        submittedRequest,
        {
          ...submittedRequest,
          referenceId: 'PA-2024-0003',
          portalReferenceId: 'P-0003',
          title: 'In progress application',
          status: PaDashboardItemStatus.PaInProgress,
        },
        {
          ...submittedRequest,
          referenceId: 'PA-2024-0004',
          portalReferenceId: 'P-0004',
          title: 'On hold application',
          status: PaDashboardItemStatus.PaOnHold,
        },
        {
          ...submittedRequest,
          referenceId: 'PA-2024-0005',
          portalReferenceId: 'P-0005',
          title: 'Completed application',
          status: PaDashboardItemStatus.PaCompleted,
        },
      ].map((request) => (
        <PaRequestItem
          key={request.portalReferenceId}
          request={request}
          tab={DashboardTab.Requests}
          setDeleteSuccess={fn()}
        />
      ))}
    </>
  ),
  play: async ({ canvas }) => {
    await Promise.all(
      [
        'Fuel dispenser flow meter',
        'In progress application',
        'On hold application',
        'Completed application',
      ].map((name) =>
        expect(canvas.getByRole('heading', { name })).toBeVisible(),
      ),
    );
  },
});

export const UnknownStatusAndReference = meta.story({
  args: {
    request: (() => {
      const request = { ...submittedRequest };
      delete request.status;
      delete request.statusDetail;
      delete request.lastUpdated;
      delete request.unreadMessageCount;
      return {
        ...request,
        portalReferenceId: ' ',
        title: 'Unmapped status application',
      };
    })(),
  },
  render: (args) => <LocationObservedPaRequestItem {...args} />,
  play: async ({ canvas, userEvent }) => {
    await expect(
      canvas.getByRole('heading', { name: 'Unmapped status application' }),
    ).toBeVisible();
    await expect(
      (await canvas.findAllByText('Unknown status'))[0],
    ).toBeVisible();
    await userEvent.click(
      canvas.getByRole('button', { name: 'Resume application' }),
    );
    await expect(canvas.getByText('/dashboard-ta')).toBeVisible();
  },
});

export const MissingTitleUsesDraftHeading = meta.story({
  args: {
    request: { ...draftRequest, title: '' },
  },
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole('heading', { name: 'Draft request for Quote' }),
    ).toBeVisible();
  },
});

export const InvalidDeleteTarget = meta.story({
  args: {
    request: {
      ...draftRequest,
      portalReferenceId: ' ',
    },
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: /actions/i }));
    await userEvent.click(
      screen.getByRole('menuitem', { name: 'Delete application' }),
    );
  },
});

export const DeleteDraftApplication = meta.story({
  beforeEach({ msw }) {
    msw.use(
      http.put(
        '/api/application/:referenceId/delete',
        () => new HttpResponse(null, { status: 204 }),
      ),
    );
  },
  play: async ({ args, canvas, userEvent }) => {
    const page = within(document.body);
    await userEvent.click(canvas.getByRole('button', { name: /actions/i }));
    await userEvent.click(
      screen.getByRole('menuitem', { name: 'Delete application' }),
    );
    await userEvent.click(
      await page.findByRole('button', { name: 'Yes, delete application' }),
    );
    await waitFor(() =>
      expect(args.setDeleteSuccess).toHaveBeenCalledWith(true),
    );
    await waitFor(() =>
      expect(
        page.queryByRole('heading', { name: 'Confirm deletion' }),
      ).not.toBeInTheDocument(),
    );
  },
});

export const DeleteDraftApplicationFailure = meta.story({
  beforeEach({ msw }) {
    msw.use(
      http.put('/api/application/:referenceId/delete', () =>
        HttpResponse.json({ message: 'Deletion failed.' }, { status: 500 }),
      ),
    );
  },
  play: async ({ args, canvas, userEvent }) => {
    const page = within(document.body);
    await userEvent.click(canvas.getByRole('button', { name: /actions/i }));
    await userEvent.click(
      screen.getByRole('menuitem', { name: 'Delete application' }),
    );
    await waitFor(() =>
      expect(
        page.getByRole('heading', { name: 'Confirm deletion' }),
      ).toBeVisible(),
    );
    await userEvent.click(
      page.getByRole('button', { name: 'Yes, delete application' }),
    );
    await waitFor(() =>
      expect(
        page.queryByRole('heading', { name: 'Confirm deletion' }),
      ).not.toBeInTheDocument(),
    );
    await expect(args.setDeleteSuccess).not.toHaveBeenCalled();
  },
});
