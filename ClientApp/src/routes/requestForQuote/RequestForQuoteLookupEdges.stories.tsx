import { http, HttpResponse } from 'msw/http';
import { expect } from 'storybook/test';
import preview from '../../../../.storybook/preview';
import InstrumentAndRequest from './instrumentAndRequest';
import { withPortalProviders } from '../../storybook/storybookHarness';

const meta = preview.meta({
  component: InstrumentAndRequest,
  decorators: [withPortalProviders],
  parameters: {
    portal: { rhf: { defaultValues: {} } },
  },
});

export const BlankAndPopulatedCategoriesUpdateTheTypeOptions = meta.story({
  beforeEach({ msw }) {
    msw.use(
      http.get('/api/lookup', ({ request }) => {
        const lookupType = new URL(request.url).searchParams.get('LookupType');
        const response =
          lookupType === 'TCPortalMeasurementCategory'
            ? [
                { id: 'electrical', label: 'Electrical' },
                { id: 'no-measurement', label: 'No measurement' },
                { label: 'Mass' },
              ]
            : [
                {
                  id: 'no-instrument',
                  label: 'No instrument',
                  parentId: 'no-measurement',
                },
                { id: 'digital', label: 'Digital', parentId: 'electrical' },
                { parentId: 'electrical' },
              ];
        return HttpResponse.json(response);
      }),
    );
  },
  play: async ({ canvas, userEvent }) => {
    await expect(
      await canvas.findByRole('heading', {
        name: 'Instrument/artefact details',
      }),
    ).toBeVisible();
    const category = canvas.getByLabelText('Measurement category');
    const type = canvas.getByLabelText('Instrument/artefact type');

    await expect(
      canvas.getByRole('option', { name: 'Electrical' }),
    ).toBeVisible();
    await userEvent.selectOptions(category, '');
    await expect(type).toHaveValue('');
    await userEvent.selectOptions(category, 'electrical');
    await expect(canvas.getByRole('option', { name: 'Digital' })).toBeVisible();
  },
});

export const LookupFailureKeepsTheInstrumentStepLoading = meta.story({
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

export const MissingAccountKeepsTheInstrumentStepLoading = meta.story({
  parameters: { portal: { authenticated: false } },
  play: async ({ canvas }) => {
    await expect(canvas.getByText('Loading...')).toBeVisible();
  },
});
