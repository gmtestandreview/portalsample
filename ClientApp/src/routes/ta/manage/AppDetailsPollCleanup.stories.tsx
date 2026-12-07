import { http, HttpResponse } from 'msw/http';
import { expect } from 'storybook/test';
import preview from '../../../../../.storybook/preview';
import { withPortalProviders } from '../../../storybook/storybookHarness';
import ApplicationDetails from './appDetails';

const applicationDetails = {
  title: 'Non-automatic weighing instrument',
  referenceId: 'PA-2024-0001',
  status: 'Submitted',
};

let waitForCountRequest: Promise<void> = Promise.resolve();
let signalCountRequest: (() => void) | undefined;
let releaseCountResponse: (() => void) | undefined;

const DashboardDestination = () => (
  <>
    <h1>Pattern approval dashboard</h1>
    <button
      type='button'
      onClick={() => {
        releaseCountResponse?.();
      }}
    >
      Release message count request
    </button>
  </>
);

const meta = preview.meta({
  component: ApplicationDetails,
  decorators: [withPortalProviders],
  parameters: {
    layout: 'fullscreen',
    portal: {
      authenticated: true,
      routePath: '/ta/:id/manage',
      initialEntries: ['/ta/PA-2024-0001/manage'],
      destinationRoutes: [
        { path: '/dashboard', element: <DashboardDestination /> },
      ],
    },
  },
});

export const PollResponseAfterUnmount = meta.story({
  beforeEach({ msw }) {
    signalCountRequest = undefined;
    releaseCountResponse = undefined;
    waitForCountRequest = new Promise((resolve) => {
      signalCountRequest = resolve;
    });
    msw.use(
      http.get('/api/request-for-pattern-approval/:id/app-details', () =>
        HttpResponse.json({ applicationDetails }),
      ),
      http.get(
        '/api/request-for-pattern-approval/:id/app-messages-count',
        async () => {
          await new Promise<void>((resolve) => {
            releaseCountResponse = resolve;
            signalCountRequest?.();
          });
          return HttpResponse.json(3);
        },
      ),
    );
  },
  play: async ({ canvas, userEvent }) => {
    await expect(
      await canvas.findByRole('heading', { name: 'Application status' }),
    ).toBeVisible();
    await waitForCountRequest;

    await userEvent.click(
      canvas.getByRole('link', { name: /back to dashboard/i }),
    );
    await expect(
      await canvas.findByRole('heading', {
        name: 'Pattern approval dashboard',
      }),
    ).toBeVisible();
    await userEvent.click(
      canvas.getByRole('button', { name: 'Release message count request' }),
    );
    await expect(
      canvas.getByRole('heading', {
        name: 'Pattern approval dashboard',
      }),
    ).toBeVisible();
  },
});
