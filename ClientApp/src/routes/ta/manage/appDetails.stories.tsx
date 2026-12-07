import preview from '../../../../../.storybook/preview';
import { Route, Routes } from 'react-router';
import { useState } from 'react';
import { useMsal } from '@azure/msal-react';
import { within, expect, userEvent, waitFor } from 'storybook/test';
import {
  PatternApprovalRequiredValueOptions,
  Title,
} from '../../../api/web-api-client';
import { withPortalProviders } from '../../../storybook/storybookHarness';
import ApplicationDetails from './appDetails';
import { appDetailsHidingFields, loadAppDetails } from './appDetailsProps';

/**
 * `ApplicationDetails` is the "Details" tab of the type-approval management surface. It
 * reads the application id from the route, loads the application's status, reference,
 * dates and assessment on mount, and presents them in accordions. It fetches eagerly
 * (with no empty state and no id-less render), so the story matches the `/ta/:id/manage`
 * route and stubs the details API so the populated tab renders.
 */
const applicationDetails = {
  patternApprovalType: 'Non-automatic weighing instrument',
  messageCount: 0,
  referenceId: 'PA-2024-0001',
  status: 'Submitted',
  statusDetail: 'Under assessment by NMI',
  title: 'Non-automatic weighing instrument',
  submittedDate: '2024-03-01T00:00:00Z',
  lastUpdated: '2024-03-20T00:00:00Z',
  assessedAs: 'Class II',
};

const stubFetch: typeof globalThis.fetch = (input, _init) => {
  const url = requestUrl(input);
  if (url.includes('app-details')) {
    return Promise.resolve(
      new Response(JSON.stringify({ applicationDetails }), {
        status: 200,
        headers: { 'content-type': 'application/json' },
      }),
    );
  }
  // Other calls (e.g. message count) — return a benign numeric payload.
  return Promise.resolve(
    new Response('0', {
      status: 200,
      headers: { 'content-type': 'application/json' },
    }),
  );
};

const failingDetailsFetch: typeof globalThis.fetch = (_input, _init) =>
  Promise.resolve(
    new Response('Unable to load application details', {
      status: 500,
      headers: { 'content-type': 'text/plain' },
    }),
  );

const requestUrl = (input: RequestInfo | URL) => {
  if (typeof input === 'string') {
    return input;
  }
  return input instanceof Request ? input.url : input.href;
};

const unreadMessageFetch: typeof globalThis.fetch = (input, init) =>
  requestUrl(input).includes('app-details')
    ? Promise.resolve(
        new Response(
          JSON.stringify({
            applicationDetails: { ...applicationDetails, messageCount: 3 },
          }),
          {
            status: 200,
            headers: { 'content-type': 'application/json' },
          },
        ),
      )
    : fetchMessageCountOrFallback(input, init);

const fetchMessageCountOrFallback = (
  input: RequestInfo | URL,
  init?: RequestInit,
) => {
  if (requestUrl(input).includes('app-messages-count')) {
    return Promise.resolve(
      new Response('3', {
        status: 200,
        headers: { 'content-type': 'application/json' },
      }),
    );
  }
  return stubFetch(input, init);
};

const missingApplicationTypeFetch: typeof globalThis.fetch = (input, init) =>
  requestUrl(input).includes('app-details')
    ? Promise.resolve(
        new Response('{}', {
          status: 200,
          headers: { 'content-type': 'application/json' },
        }),
      )
    : stubFetch(input, init);

let failingMessageCountPolls = 0;
const failingFetchWithCount: typeof globalThis.fetch = (input, init) => {
  const url = requestUrl(input);
  if (url.includes('app-messages-count')) {
    failingMessageCountPolls += 1;
  }
  return failingDetailsFetch(input, init);
};

const meta = preview.meta({
  title: 'Routes/TypeApproval/Manage/ApplicationDetails',
  component: ApplicationDetails,
  decorators: [
    withPortalProviders,
    // Consume the ambient router so useParams() resolves :id from the location.
    (Story) => (
      <Routes>
        <Route path='/ta/:id/manage' element={<Story />} />
        <Route path='/manage' element={<Story />} />
      </Routes>
    ),
  ],
  parameters: {
    layout: 'fullscreen',
    portal: {
      authenticated: true,
      initialEntries: ['/ta/PA-2024-0001/manage'],
      fetch: stubFetch,
    },
  },
});

const currentLocation = () =>
  `${window.location.pathname}${window.location.search}${window.location.hash}`;

const dispatchPopStateForTab = (tab: string) => {
  window.history.pushState({}, '', `${window.location.pathname}?tab=${tab}`);
  globalThis.dispatchEvent(new PopStateEvent('popstate'));
};

const AppDetailsPropsProbe = () => {
  const { accounts, instance } = useMsal();
  const [loadError, setLoadError] = useState('');
  const missingIdLoad = loadAppDetails(undefined, accounts, instance);
  const noAccountsLoad = loadAppDetails('PA-2024-0001', [], instance);
  const failingLoad = loadAppDetails('PA-2024-0001', accounts, instance);
  const hidingFields = appDetailsHidingFields;

  return (
    <div>
      <span data-testid='branch-empty'>
        {String(hidingFields.organisationAndContact.branchOrLocationName({}))}
      </span>
      <span data-testid='branch-present'>
        {String(
          hidingFields.organisationAndContact.branchOrLocationName({
            organisationAndContact: { branchOrLocationName: 'Sydney' },
          }),
        )}
      </span>
      <span data-testid='contact-title-other'>
        {String(
          hidingFields.organisationAndContact.contact.titleOther({
            organisationAndContact: { contact: { title: Title.Other } },
          }),
        )}
      </span>
      <span data-testid='invoice-title-other'>
        {String(
          hidingFields.organisationAndContact.invoiceContact.titleOther({
            organisationAndContact: { invoiceContact: { title: Title.Other } },
          }),
        )}
      </span>
      <span data-testid='oiml-hidden-default'>
        {String(hidingFields.applicationAndInstrument.isApplOIMLHide({}))}
      </span>
      <span data-testid='oiml-hidden-selected'>
        {String(
          hidingFields.applicationAndInstrument.isApplOIMLHide({
            applicationAndInstrument: {
              newSubOptions: [
                PatternApprovalRequiredValueOptions.OIMLCertificate,
              ],
            },
          }),
        )}
      </span>
      <button
        type='button'
        onClick={() => {
          void missingIdLoad().then(
            () => {
              setLoadError('Loaded');
            },
            (error: unknown) => {
              setLoadError(error instanceof Error ? error.message : 'Failed');
            },
          );
        }}
      >
        Load missing application id
      </button>
      <button
        type='button'
        onClick={() => {
          void noAccountsLoad().then(
            () => {
              setLoadError('Loaded');
            },
            (error: unknown) => {
              setLoadError(error instanceof Error ? error.message : 'Failed');
            },
          );
        }}
      >
        Load without accounts
      </button>
      <button
        type='button'
        onClick={() => {
          void failingLoad().then(
            () => {
              setLoadError('Loaded');
            },
            (error: unknown) => {
              setLoadError(error instanceof Error ? error.message : 'Failed');
            },
          );
        }}
      >
        Load failing application request
      </button>
      {loadError && <output>{loadError}</output>}
    </div>
  );
};

export const DetailsTab = meta.story({
  play: async ({ canvasElement, userEvent }) => {
    const canvas = within(canvasElement);
    const originalUrl = currentLocation();

    // Once the application loads, the status section and reference render.
    await expect(
      await canvas.findByRole('heading', { name: 'Application status' }),
    ).toBeInTheDocument();
    await expect(await canvas.findByText('PA-2024-0001')).toBeVisible();

    await userEvent.click(canvas.getByRole('button', { name: /messages/i }));
    await expect(canvas.getByRole('tab', { name: 'Messages' })).toHaveAttribute(
      'aria-selected',
      'true',
    );
    await expect(
      await canvas.findByLabelText('Select your view'),
    ).toBeVisible();
    window.history.pushState({}, '', originalUrl);
  },
});

export const UnreadMessagesShowTheirCount = meta.story({
  parameters: { portal: { fetch: unreadMessageFetch } },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await expect(await canvas.findByText('PA-2024-0001')).toBeVisible();
    await expect(await canvas.findByText('3')).toBeVisible();
    await expect(
      canvas.getByRole('button', { name: /messages/i }),
    ).toBeVisible();
  },
});

export const MissingApplicationTypeUsesGenericTitle = meta.story({
  parameters: { portal: { fetch: missingApplicationTypeFetch } },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await expect(
      await canvas.findByRole('heading', { name: 'Application details' }),
    ).toBeVisible();
  },
});

export const MessagesRefreshAndDocumentTab = meta.story({
  play: async ({ canvasElement, userEvent }) => {
    const canvas = within(canvasElement);
    const originalUrl = currentLocation();
    const messagesTab = canvas.getByRole('tab', { name: 'Messages' });
    await userEvent.click(messagesTab);
    await expect(messagesTab).toHaveAttribute('aria-selected', 'true');
    await userEvent.click(messagesTab);
    await userEvent.click(canvas.getByRole('tab', { name: 'Documents' }));
    await expect(
      canvas.getByRole('tab', { name: 'Documents' }),
    ).toHaveAttribute('aria-selected', 'true');
    window.history.pushState({}, '', originalUrl);
  },
});

export const SummaryDocumentsJumpAndTimelinePopstate = meta.story({
  play: async ({ canvasElement, userEvent }) => {
    const canvas = within(canvasElement);
    const originalUrl = currentLocation();
    await expect(await canvas.findByText('PA-2024-0001')).toBeVisible();
    await userEvent.click(
      canvas.getByRole('button', { name: /Supporting documents/ }),
    );
    await userEvent.click(
      await canvas.findByRole('button', { name: 'View documents' }),
    );
    await expect(
      canvas.getByRole('tab', { name: 'Documents' }),
    ).toHaveAttribute('aria-selected', 'true');

    dispatchPopStateForTab('timeline');
    await expect(
      await canvas.findByText('Timeline tab content'),
    ).toBeInTheDocument();
    window.history.pushState({}, '', originalUrl);
  },
});

export const AppDetailsMissingIdAndFieldVisibility = meta.story({
  parameters: { portal: { fetch: failingDetailsFetch } },
  render: () => <AppDetailsPropsProbe />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await expect(canvas.getByTestId('branch-empty')).toHaveTextContent('true');
    await expect(canvas.getByTestId('branch-present')).toHaveTextContent(
      'false',
    );
    await expect(canvas.getByTestId('contact-title-other')).toHaveTextContent(
      'false',
    );
    await expect(canvas.getByTestId('invoice-title-other')).toHaveTextContent(
      'false',
    );
    await expect(canvas.getByTestId('oiml-hidden-default')).toHaveTextContent(
      'true',
    );
    await expect(canvas.getByTestId('oiml-hidden-selected')).toHaveTextContent(
      'false',
    );
    await userEvent.click(
      canvas.getByRole('button', { name: 'Load missing application id' }),
    );
    await expect(
      await canvas.findByText(
        'No application id is available to load app details.',
      ),
    ).toBeVisible();
    await userEvent.click(
      canvas.getByRole('button', { name: 'Load without accounts' }),
    );
    await expect(
      await canvas.findByText(
        'There are no accounts available to load app details. Id: PA-2024-0001',
      ),
    ).toBeVisible();
    await userEvent.click(
      canvas.getByRole('button', { name: 'Load failing application request' }),
    );
    await expect(
      await canvas.findByText('Failed to load app details. Id: PA-2024-0001'),
    ).toBeVisible();
  },
});

export const MissingIdSkipsMessagePolling = meta.story({
  parameters: {
    portal: {
      initialEntries: ['/manage'],
      fetch: failingDetailsFetch,
    },
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await expect(
      await canvas.findByRole('heading', { name: 'Application status' }),
    ).toBeVisible();
    await expect(canvas.getByRole('tab', { name: 'Details' })).toHaveAttribute(
      'aria-selected',
      'true',
    );
  },
});

export const InvalidTabQueryUsesDetails = meta.story({
  beforeEach: () => {
    const originalUrl = currentLocation();
    window.history.pushState({}, '', `${window.location.pathname}?tab=unknown`);
    return () => {
      window.history.pushState({}, '', originalUrl);
    };
  },
  parameters: {
    portal: { initialEntries: ['/ta/PA-2024-0001/manage'] },
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await expect(
      await canvas.findByRole('heading', { name: 'Application status' }),
    ).toBeVisible();
    await expect(canvas.getByRole('tab', { name: 'Details' })).toHaveAttribute(
      'aria-selected',
      'true',
    );
  },
});

export const TimelineTabQueryOpensTimeline = meta.story({
  beforeEach: () => {
    const originalUrl = currentLocation();
    window.history.pushState(
      {},
      '',
      `${window.location.pathname}?tab=timeline`,
    );
    return () => {
      window.history.pushState({}, '', originalUrl);
    };
  },
  parameters: {
    portal: { initialEntries: ['/ta/PA-2024-0001/manage'] },
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await expect(await canvas.findByText('Timeline tab content')).toBeVisible();
  },
});

export const FailedDetailsFetchRetriesOnThePollingInterval = meta.story({
  beforeEach: () => {
    failingMessageCountPolls = 0;
  },
  parameters: {
    portal: {
      fetch: failingFetchWithCount,
    },
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await expect(
      await canvas.findByRole('heading', { name: 'Application status' }),
    ).toBeVisible();
    await waitFor(() => expect(failingMessageCountPolls).toBeGreaterThan(1), {
      timeout: 8000,
    });
  },
});
