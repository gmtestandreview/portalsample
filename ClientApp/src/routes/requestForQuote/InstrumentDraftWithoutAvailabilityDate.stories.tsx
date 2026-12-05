import { useMsal } from '@azure/msal-react';
import { http, HttpResponse } from 'msw/http';
import { expect, waitFor } from 'storybook/test';
import preview from '../../../../.storybook/preview';
import { YesNo } from '../../api/web-api-client';
import type { InstrumentAndRequestStep } from '../../api/web-api-client';
import {
  defaultAccountDetails,
  withPortalProviders,
} from '../../storybook/storybookHarness';
import instrumentAndRequestProps from './instrumentAndRequestProps';

const observedBodies: unknown[] = [];
let observedError: unknown;
const invalidDateValues: InstrumentAndRequestStep = {
  hasSerialNumber: YesNo.No,
  manufacturer: 'Fluke',
  model: '1524',
};
Reflect.set(
  invalidDateValues,
  'preferredInstrumentOrArtefactAvailabilityDate',
  'not-a-date',
);

const InstrumentDraftSaveProbe = () => {
  const { accounts, instance } = useMsal();
  const props = instrumentAndRequestProps(
    'RFQ-2024-000777',
    accounts,
    instance,
    defaultAccountDetails,
    [],
    'Request for quote',
  );
  const values: InstrumentAndRequestStep = {
    hasSerialNumber: YesNo.No,
    manufacturer: 'Fluke',
    model: '1524',
  };
  const save = (draftValues: InstrumentAndRequestStep) => {
    const pendingSave = props.onSaveAndExit?.(draftValues, true);
    if (pendingSave) {
      void pendingSave.catch((error: unknown) => {
        observedError = error;
      });
    }
  };
  const saveDraft = () => {
    save(values);
  };
  const saveInvalidDateDraft = () => {
    save(invalidDateValues);
  };

  return (
    <>
      <button type='button' onClick={saveDraft}>
        Save draft
      </button>
      <button type='button' onClick={saveInvalidDateDraft}>
        Save invalid date draft
      </button>
    </>
  );
};

const meta = preview.meta({
  component: InstrumentDraftSaveProbe,
  decorators: [withPortalProviders],
  beforeEach: () => {
    observedBodies.length = 0;
    observedError = undefined;
    return () => {
      observedBodies.length = 0;
      observedError = undefined;
    };
  },
});

export const MissingAvailabilityDateRemainsOmitted = meta.story({
  beforeEach({ msw }) {
    msw.use(
      http.put(
        '/api/request-for-quote/:id/instrument-and-request',
        async ({ request }) => {
          observedBodies.push(await request.json());
          return new HttpResponse(null, { status: 204 });
        },
      ),
    );
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Save draft' }));
    await waitFor(() => expect(observedBodies).toHaveLength(1));
    await expect(observedBodies[0]).toMatchObject({
      applicationId: 'RFQ-2024-000777',
      isCompletingStep: false,
      formStep: {
        hasSerialNumber: 'No',
        manufacturer: 'Fluke',
        model: '1524',
      },
    });
    await expect(observedBodies[0]).not.toHaveProperty(
      'formStep.preferredInstrumentOrArtefactAvailabilityDate',
    );
    await expect(observedError).toBeUndefined();
  },
});

export const InvalidAvailabilityDateRemainsUnchanged = meta.story({
  beforeEach({ msw }) {
    msw.use(
      http.put(
        '/api/request-for-quote/:id/instrument-and-request',
        async ({ request }) => {
          observedBodies.push(await request.json());
          return new HttpResponse(null, { status: 204 });
        },
      ),
    );
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(
      canvas.getByRole('button', { name: 'Save invalid date draft' }),
    );
    await waitFor(() => expect(observedBodies).toHaveLength(1));
    await expect(observedBodies[0]).toHaveProperty(
      'formStep.preferredInstrumentOrArtefactAvailabilityDate',
      'not-a-date',
    );
  },
});
