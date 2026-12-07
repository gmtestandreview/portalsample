import { http, HttpResponse } from 'msw/http';
import { Link } from 'react-router';
import { expect, waitFor } from 'storybook/test';
import preview from '../../../../.storybook/preview';
import { withPortalProviders } from '../../storybook/storybookHarness';
import RfqInstrumentSummary from './summary/RfqInstrumentSummary';

const instrumentValues = {
  organisationAndContact: {},
  instrumentAndRequest: {
    measurementCategory: 'unknown-category',
    instrumentOrArtefactType: 'unknown-type',
  },
};

let releaseLookups: (() => void) | undefined;
let lookupRequests = 0;
let lookupResponses = 0;
let lookupGate = Promise.resolve();

const resetLookupGate = () => {
  lookupRequests = 0;
  lookupResponses = 0;
  let release: (() => void) | undefined;
  lookupGate = new Promise<void>((resolve) => {
    release = resolve;
  });
  releaseLookups = () => {
    release?.();
  };
};

const InstrumentSummaryUnmountHarness = () => (
  <>
    <Link to='/outside'>Leave summary while loading</Link>
    <RfqInstrumentSummary values={instrumentValues} />
  </>
);

const meta = preview.meta({
  component: InstrumentSummaryUnmountHarness,
  decorators: [withPortalProviders],
  beforeEach: resetLookupGate,
  parameters: {
    portal: {
      routePath: '/instrument-summary',
      initialEntries: ['/instrument-summary'],
      destinationRoutes: [
        { path: '/outside', element: <h1>Outside the summary</h1> },
      ],
    },
  },
});

export const UnmountBeforeLookupsResolveLeavesTheSummaryOutside = meta.story({
  beforeEach({ msw }) {
    msw.use(
      http.get('/api/lookup', async () => {
        lookupRequests += 1;
        await lookupGate;
        lookupResponses += 1;
        return HttpResponse.json([]);
      }),
    );
  },
  play: async ({ canvas, userEvent }) => {
    await waitFor(() => expect(lookupRequests).toBe(2));
    await userEvent.click(
      canvas.getByRole('link', { name: 'Leave summary while loading' }),
    );
    await expect(
      await canvas.findByRole('heading', { name: 'Outside the summary' }),
    ).toBeVisible();
    releaseLookups?.();
    await waitFor(() => expect(lookupResponses).toBe(2));
    await expect(
      canvas.getByRole('heading', { name: 'Outside the summary' }),
    ).toBeVisible();
  },
});
