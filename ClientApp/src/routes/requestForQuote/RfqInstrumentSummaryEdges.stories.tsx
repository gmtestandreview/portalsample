import { http, HttpResponse } from 'msw/http';
import { expect } from 'storybook/test';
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
Reflect.set(
  instrumentValues.instrumentAndRequest,
  'measurementReportAndCertificateRequired',
  'Unexpected answer',
);
Reflect.set(
  instrumentValues.instrumentAndRequest,
  'preferredInstrumentOrArtefactAvailabilityDate',
  'not-a-date',
);

const meta = preview.meta({
  component: RfqInstrumentSummary,
  decorators: [withPortalProviders],
  args: { values: instrumentValues },
});

export const UnknownAnswersAndDateUseVisibleFallbacks = meta.story({
  beforeEach({ msw }) {
    msw.use(
      http.get('/api/lookup', ({ request }) => {
        const lookupType = new URL(request.url).searchParams.get('LookupType');
        const results =
          lookupType === 'TCPortalMeasurementCategory'
            ? [{ id: 'no-measurement', label: 'No measurement' }]
            : [
                { id: 'no-instrument', label: 'No instrument' },
                { id: 'digital', parentId: 'electrical' },
              ];
        return HttpResponse.json(results);
      }),
    );
  },
  play: async ({ canvas }) => {
    await expect(await canvas.findByText('Request details')).toBeVisible();
    const reportFallback = canvas.getByText(
      (text, element) =>
        text === 'No details added' &&
        element?.parentElement?.textContent.includes(
          'Measurement report/certificate required',
        ) === true,
    );
    await expect(reportFallback).toBeVisible();
    await expect(canvas.getByText('not-a-date')).toBeVisible();
  },
});

export const LookupFailureKeepsTheSummaryLoading = meta.story({
  beforeEach({ msw }) {
    msw.use(
      http.get('/api/lookup', () =>
        HttpResponse.json({ title: 'Server error' }, { status: 500 }),
      ),
    );
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByText('Loading...')).toBeVisible();
  },
});
