import preview from '../../../../../.storybook/preview';
import { http, HttpResponse } from 'msw/http';
import { expect, screen, userEvent, waitFor } from 'storybook/test';
import { useLocation } from 'react-router';
import RFQDeleteModal from '.';
import { withPortalProviders } from '../../../storybook/storybookHarness';

const LocationPath = () => {
  const { pathname } = useLocation();
  return <output>{pathname}</output>;
};

const meta = preview.meta({
  component: RFQDeleteModal,
  tags: ['!autodocs'],
  decorators: [withPortalProviders],
  parameters: {
    portal: {
      initialEntries: ['/request'],
      modalState: {
        showBranchSelector: false,
        showRFQDeleteModal: true,
      },
    },
  },
});

export const HandlesDeleteFailure = meta.story({
  parameters: {
    portal: { modalState: { rfqId: 'RFQ-2026-001' } },
  },
  render: () => (
    <>
      <RFQDeleteModal />
      <LocationPath />
    </>
  ),
  beforeEach({ msw }) {
    msw.use(
      http.put('/api/application/RFQ-2026-001/delete', () =>
        HttpResponse.json({}, { status: 500 }),
      ),
    );
  },
  play: async ({ canvas }) => {
    await userEvent.click(
      await screen.findByRole('button', { name: 'Yes, delete' }),
    );
    await waitFor(() => expect(canvas.getByText('/')).toBeVisible());
  },
});

export const SkipsDeleteWithoutRequestId = meta.story({
  render: () => (
    <>
      <RFQDeleteModal />
      <LocationPath />
    </>
  ),
  play: async ({ canvas }) => {
    await userEvent.click(
      await screen.findByRole('button', { name: 'Yes, delete' }),
    );
    await waitFor(() => expect(canvas.getByText('/')).toBeVisible());
  },
});
