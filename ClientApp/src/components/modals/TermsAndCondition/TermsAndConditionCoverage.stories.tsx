import preview from '../../../../../.storybook/preview';
import { http, HttpResponse } from 'msw/http';
import { expect, fn, screen, userEvent, waitFor } from 'storybook/test';
import TermsAndConditionModal from '.';
import { withPortalProviders } from '../../../storybook/storybookHarness';

const setAgree = fn();

const meta = preview.meta({
  component: TermsAndConditionModal,
  tags: ['!autodocs'],
  decorators: [withPortalProviders],
  parameters: {
    portal: {
      authenticated: true,
      accountDetails: { userAcceptedTermsOfUse: false },
    },
  },
});

export const AcceptsTerms = meta.story({
  parameters: {
    portal: { accountDispatch: { setAgree } },
  },
  beforeEach({ msw }) {
    setAgree.mockClear();
    msw.use(http.put('/api/users/accept-terms', () => HttpResponse.json(null)));
  },
  play: async () => {
    await userEvent.click(
      await screen.findByRole('button', { name: 'Agree and continue' }),
    );
    await waitFor(() => expect(setAgree).toHaveBeenCalledTimes(1));
  },
});

export const ShowsSaveError = meta.story({
  beforeEach({ msw }) {
    msw.use(
      http.put('/api/users/accept-terms', () =>
        HttpResponse.json({}, { status: 500 }),
      ),
    );
  },
  play: async () => {
    await userEvent.click(
      await screen.findByRole('button', { name: 'Agree and continue' }),
    );
    await expect(await screen.findByRole('alert')).toHaveTextContent(
      'Error found trying to save terms and condition',
    );
  },
});

export const WaitsWithoutAccount = meta.story({
  parameters: {
    portal: { authenticated: false },
  },
  play: async () => {
    const agree = await screen.findByRole('button', {
      name: 'Agree and continue',
    });
    await waitFor(() => expect(agree).toBeVisible());
    await userEvent.click(agree);
    await waitFor(() => expect(agree).toBeVisible());
  },
});
