import { http, HttpResponse } from 'msw/http';
import { Link } from 'react-router';
import { expect, waitFor } from 'storybook/test';
import preview from '../../../../.storybook/preview';
import RequestForQuote from '.';
import { withPortalProviders } from '../../storybook/storybookHarness';

const APPLICATION_ID = 'RFQ-2024-000777';

const createStatusGate = () => {
  let release: (() => void) | undefined;
  const waitForRelease = new Promise<void>((resolve) => {
    release = resolve;
  });
  return {
    waitForRelease,
    release: () => {
      release?.();
    },
  };
};

let statusGate = createStatusGate();
let statusRequestStarted = false;
let statusResponseReturned = false;

const heldStatuses = (statusCode = 200) =>
  http.get('/api/request-for-quote/:id/step-statuses', async () => {
    statusRequestStarted = true;
    await statusGate.waitForRelease;
    statusResponseReturned = true;
    return statusCode === 200
      ? HttpResponse.json([{ status: 'NotStarted' }])
      : HttpResponse.json({ title: 'Server error' }, { status: statusCode });
  });

const RequestForQuoteUnmountHarness = () => (
  <>
    <Link to='/outside'>Leave while loading</Link>
    <RequestForQuote />
  </>
);

const meta = preview.meta({
  component: RequestForQuoteUnmountHarness,
  decorators: [withPortalProviders],
  beforeEach: () => {
    statusGate = createStatusGate();
    statusRequestStarted = false;
    statusResponseReturned = false;
  },
  parameters: {
    portal: {
      routePath: '/request-for-quote/:id/*',
      initialEntries: [
        `/request-for-quote/${APPLICATION_ID}/organisation-and-contact`,
      ],
      destinationRoutes: [
        { path: '/outside', element: <h1>Outside the wizard</h1> },
      ],
    },
  },
});

export const UnmountDuringStatusLoadDoesNotNavigateOnSuccess = meta.story({
  beforeEach({ msw }) {
    msw.use(heldStatuses());
  },
  play: async ({ canvas, userEvent }) => {
    await waitFor(() => expect(statusRequestStarted).toBe(true));
    await userEvent.click(
      canvas.getByRole('link', { name: 'Leave while loading' }),
    );
    await expect(
      await canvas.findByRole('heading', { name: 'Outside the wizard' }),
    ).toBeVisible();
    statusGate.release();
    await waitFor(() => expect(statusResponseReturned).toBe(true));
    await expect(
      canvas.getByRole('heading', { name: 'Outside the wizard' }),
    ).toBeVisible();
  },
});

export const UnmountDuringStatusFailureDoesNotNavigateAgain = meta.story({
  beforeEach({ msw }) {
    msw.use(heldStatuses(500));
  },
  play: async ({ canvas, userEvent }) => {
    await waitFor(() => expect(statusRequestStarted).toBe(true));
    await userEvent.click(
      canvas.getByRole('link', { name: 'Leave while loading' }),
    );
    await expect(
      await canvas.findByRole('heading', { name: 'Outside the wizard' }),
    ).toBeVisible();
    statusGate.release();
    await waitFor(() => expect(statusResponseReturned).toBe(true));
    await expect(
      canvas.getByRole('heading', { name: 'Outside the wizard' }),
    ).toBeVisible();
  },
});
