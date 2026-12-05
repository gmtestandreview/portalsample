import preview from '../../../../.storybook/preview';
import { expect } from 'storybook/test';
import type { DashboardItemDto } from '../../api/web-api-client';
import { DashboardItemStatus } from '../../routes/common/enums';
import { withPortalProviders } from '../../storybook/storybookHarness';
import RequestList from './index';

const DRAFT_REQUEST: DashboardItemDto = {
  referenceId: 'RFQ-2024-001234',
  status: DashboardItemStatus.QuoteDrafted,
  requestedFor: 'Storybook Organisation',
  lastUpdated: new Date('2024-03-15'),
  requestForQuote: {
    id: 1,
    manufacturer: 'Fluke',
    model: '87V',
    serialNumber: 'SN123456',
    measurementCategory: 'Electrical',
    artefactType: 'Multimeter',
    requestSubmitted: new Date('2024-03-15'),
    contactDetails: {
      firstName: 'Taylor',
      lastName: 'Nguyen',
      email: 'taylor.nguyen@example.com',
      businessPhone: '02 1234 5678',
    },
    hideFromDashboard: false,
  },
};

const meta = preview.meta({
  component: RequestList,
  decorators: [withPortalProviders],
  parameters: {
    layout: 'padded',
    portal: { authenticated: true },
  },
});

export const Populated = meta.story({
  args: {
    requests: [DRAFT_REQUEST],
    isDataLoading: false,
    userAcceptedTermsOfUse: true,
  },
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole('heading', { name: 'Fluke 87V' }),
    ).toBeVisible();
  },
});

export const Empty = meta.story({
  args: {
    isDataLoading: false,
    userAcceptedTermsOfUse: true,
  },
  play: async ({ canvas }) => {
    await expect(
      canvas.getByText(/you currently have no requests/i),
    ).toBeVisible();
  },
});

export const Loading = meta.story({
  args: {
    requests: [],
    isDataLoading: true,
    userAcceptedTermsOfUse: true,
  },
  play: async ({ canvas }) => {
    await expect(
      canvas.queryByText(/you currently have no requests/i),
    ).not.toBeInTheDocument();
  },
});

export const TermsNotAccepted = meta.story({
  args: {
    requests: [DRAFT_REQUEST],
    isDataLoading: false,
    userAcceptedTermsOfUse: false,
  },
  play: async ({ canvas }) => {
    await expect(
      canvas.queryByRole('heading', { name: 'Fluke 87V' }),
    ).not.toBeInTheDocument();
    await expect(
      canvas.getByText(/you currently have no requests/i),
    ).toBeVisible();
  },
});
