import { useNavigate } from 'react-router';
import preview from '../../../../.storybook/preview';
import { http, HttpResponse } from 'msw';
import { expect, waitFor } from 'storybook/test';
import Quotation from './index';
import { withPortalProviders } from '../../storybook/storybookHarness';

const lookupState: {
  started: boolean;
  resolve: ((response: Response) => void) | undefined;
} = { started: false, resolve: undefined };

const NavigationHarness = ({ failure }: Readonly<{ failure: boolean }>) => {
  const navigate = useNavigate();

  return (
    <>
      <button type='button' onClick={() => void navigate('/leave-quotation')}>
        Leave quotation
      </button>
      <Quotation isSummary={false} />
      {failure && <span>Request will fail after leaving.</span>}
    </>
  );
};

const meta = preview.meta({
  component: NavigationHarness,
  decorators: [withPortalProviders],
  parameters: {
    layout: 'fullscreen',
    portal: {
      routePath: '/quotation/:id/*',
      initialEntries: ['/quotation/storybook-reference'],
      destinationRoutes: [
        { path: '/leave-quotation', element: <h1>Quotation closed</h1> },
      ],
    },
  },
  beforeEach: ({ msw }) => {
    lookupState.started = false;
    lookupState.resolve = undefined;
    msw.use(
      http.get(
        '/api/quote/get-quote-request-details-byrefid',
        () =>
          new Promise<Response>((resolve) => {
            lookupState.started = true;
            lookupState.resolve = resolve;
          }),
      ),
    );
  },
});

export const SuccessfulResponseAfterLeaving = meta.story({
  args: { failure: false },
  play: async ({ canvas, userEvent }) => {
    await waitFor(() => expect(lookupState.started).toBe(true));
    await userEvent.click(
      canvas.getByRole('button', { name: 'Leave quotation' }),
    );
    await expect(
      await canvas.findByRole('heading', { name: 'Quotation closed' }),
    ).toBeVisible();
    lookupState.resolve?.(HttpResponse.json({}));
  },
});

export const FailedResponseAfterLeaving = meta.story({
  args: { failure: true },
  play: async ({ canvas, userEvent }) => {
    await waitFor(() => expect(lookupState.started).toBe(true));
    await userEvent.click(
      canvas.getByRole('button', { name: 'Leave quotation' }),
    );
    await expect(
      await canvas.findByRole('heading', { name: 'Quotation closed' }),
    ).toBeVisible();
    lookupState.resolve?.(HttpResponse.json({}, { status: 500 }));
  },
});
