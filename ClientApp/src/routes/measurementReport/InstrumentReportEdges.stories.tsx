import { InteractionStatus } from '@azure/msal-browser';
import preview from '../../../../.storybook/preview';
import { http, HttpResponse } from 'msw';
import { expect, fn, waitFor } from 'storybook/test';
import { withPortalProviders } from '../../storybook/storybookHarness';
import InstrMeasurementReport from './indexList';

const reportRequests = fn();

const meta = preview.meta({
  component: InstrMeasurementReport,
  decorators: [withPortalProviders],
  parameters: {
    layout: 'fullscreen',
    portal: {
      authenticated: true,
      routePath: '/instrument-reports/:id',
      initialEntries: ['/instrument-reports/INS-1'],
    },
  },
  beforeEach: ({ msw }) => {
    reportRequests.mockClear();
    msw.use(
      http.get(
        '/api/dashboard/get-dashboard-instrument-artefact-reports',
        () => {
          reportRequests();
          return HttpResponse.json({
            items: [],
            currentPage: 1,
            totalPages: 1,
          });
        },
      ),
    );
  },
});

export const LookupFailureShowsEmptyReportShell = meta.story({
  beforeEach: ({ msw }) => {
    msw.use(
      http.get(
        '/api/dashboard/get-dashboard-instrument-artefact-reports',
        () => {
          reportRequests();
          return HttpResponse.json({}, { status: 500 });
        },
      ),
    );
  },
  play: async ({ canvas }) => {
    await expect(
      await canvas.findByRole('heading', { level: 1, name: 'INS-1' }),
    ).toBeVisible();
    await waitFor(() => expect(reportRequests).toHaveBeenCalled());
    await expect(canvas.queryByTestId('instReports-table')).toBeNull();
  },
});

export const WaitsForOrganisationDetails = meta.story({
  parameters: {
    portal: { accountDetails: { organisationCRMGuid: undefined } },
  },
  play: async ({ canvas }) => {
    await expect(
      await canvas.findByRole('heading', { level: 1, name: 'INS-1' }),
    ).toBeVisible();
    await expect(reportRequests).not.toHaveBeenCalled();
  },
});

export const WaitsForAuthenticationToFinish = meta.story({
  parameters: {
    portal: {
      msalContext: { inProgress: InteractionStatus.None, accounts: [] },
    },
  },
  play: async ({ canvas }) => {
    await expect(
      await canvas.findByRole('heading', { level: 1, name: 'INS-1' }),
    ).toBeVisible();
    await expect(reportRequests).not.toHaveBeenCalled();
  },
});
