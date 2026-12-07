import type { IPublicClientApplication } from '@azure/msal-browser';
import { http, HttpResponse } from 'msw/http';
import { expect, fn } from 'storybook/test';
import preview from '../../../../.storybook/preview';
import {
  InvoiceSentToValues,
  ReportAddressTypeValues,
  ReturnAddressTypeValues,
  ReturnContactTypeValues,
  ReturnMethodValues,
  Title,
} from '../../api/web-api-client';
import type { FormStepStatusDto } from '../../api/web-api-client';
import type { FormValues } from '../../components/forms/types';
import { isHidden } from '../../components/forms/utils';
import type { WizardStepProps } from '../../components/forms/WizardForm/types';
import {
  defaultAccountDetails,
  mockMsalAccount,
} from '../../storybook/storybookHarness';
import deliveryAndReturnProps from './deliveryAndReturnProps';
import paymentDetailsProps from './paymentDetailsProps';
import reportRecipientProps from './reportRecipientProps';

const APPLICATION_ID = 'QA-2024-000900';
const QUOTE_REFERENCE = 'Q-2024-000456';
const QUOTE_STEP_PATH = `*/api/accept-quote/${APPLICATION_ID}/:step`;
const LOAD_ERROR = 'There was an error retrieving your details.';
const SAVE_ERROR = 'No authenticated account available to save form.';

const tokenProvider = {
  acquireTokenSilent: () =>
    Promise.resolve({ accessToken: 'mock-access-token' }),
} as unknown as IPublicClientApplication;

const sampleValues = {
  'report-recipient': { organisationName: 'Sydney Laboratory' },
  'delivery-and-return': { returnMethod: ReturnMethodValues.ClientWillProvide },
  'payment-details': { invoiceSentTo: InvoiceSentToValues.SamePerson },
};

const getQuoteSteps = (accounts = [mockMsalAccount]) => {
  const formStepStatus: FormStepStatusDto[] = [];
  const context = [
    accounts,
    tokenProvider,
    defaultAccountDetails,
    formStepStatus,
    'Accept quote',
  ] as const;
  return {
    recipient: reportRecipientProps(
      APPLICATION_ID,
      QUOTE_REFERENCE,
      ...context,
    ),
    delivery: deliveryAndReturnProps(APPLICATION_ID, ...context),
    payment: paymentDetailsProps(APPLICATION_ID, ...context),
  };
};

const observeStepSave = fn();

const assertStepPersistence = async <T extends FormValues>(
  step: WizardStepProps<T>,
  values: T,
) => {
  await expect(step.loadStepValues()).resolves.toEqual({ stepValues: values });
  await step.onSaveAndExit?.(values, true);
  await step.onSaveAndNext?.(values, true);
  await Promise.all(
    [false, true].map((isCompletingStep) =>
      expect(observeStepSave).toHaveBeenCalledWith(
        step.location.slice(1),
        'Bearer mock-access-token',
        { applicationId: APPLICATION_ID, formStep: values, isCompletingStep },
      ),
    ),
  );
};

const isQuoteStep = (step: unknown): step is keyof typeof sampleValues =>
  typeof step === 'string' && Object.hasOwn(sampleValues, step);

const meta = preview.meta({ component: () => null });

export const LoadsAndSavesAuthenticatedQuoteSteps = meta.story({
  beforeEach: ({ msw }) => {
    observeStepSave.mockClear();
    msw.use(
      http.get(QUOTE_STEP_PATH, ({ params }) =>
        isQuoteStep(params['step'])
          ? HttpResponse.json(sampleValues[params['step']])
          : new HttpResponse(null, { status: 404 }),
      ),
      http.put(QUOTE_STEP_PATH, async ({ params, request }) => {
        observeStepSave(
          params['step'],
          request.headers.get('Authorization'),
          await request.json(),
        );
        return new HttpResponse(null, { status: 204 });
      }),
    );
  },
  play: async () => {
    const { recipient, delivery, payment } = getQuoteSteps();
    await assertStepPersistence(recipient, sampleValues['report-recipient']);
    await assertStepPersistence(delivery, sampleValues['delivery-and-return']);
    await assertStepPersistence(payment, sampleValues['payment-details']);
  },
});

export const RejectsQuoteChangesWithoutAnAccount = meta.story({
  play: async () => {
    const steps = Object.values(getQuoteSteps([]));
    await Promise.all(
      steps.flatMap((step) => [
        expect(step.loadStepValues()).rejects.toThrow(LOAD_ERROR),
        expect(step.onSaveAndExit?.({}, true)).rejects.toThrow(SAVE_ERROR),
      ]),
    );
  },
});

export const SurfacesQuoteStepServerFailures = meta.story({
  beforeEach: ({ msw }) => {
    const serviceUnavailable = () => new HttpResponse(null, { status: 503 });
    msw.use(
      http.get(QUOTE_STEP_PATH, serviceUnavailable),
      http.put(QUOTE_STEP_PATH, serviceUnavailable),
    );
  },
  play: async () => {
    const { recipient, delivery, payment } = getQuoteSteps();
    await Promise.all([
      expect(payment.loadStepValues()).rejects.toThrow(LOAD_ERROR),
      expect(recipient.loadStepValues()).rejects.toMatchObject({ status: 503 }),
      expect(delivery.loadStepValues()).rejects.toMatchObject({ status: 503 }),
      ...[recipient, delivery, payment].map((step) =>
        expect(step.onSaveAndNext?.({}, true)).rejects.toMatchObject({
          status: 503,
        }),
      ),
    ]);
  },
});

const assertRecipientFields = async () => {
  const { recipient } = getQuoteSteps();
  const rules = recipient.hidingFields ?? {};
  await expect(isHidden('contact.titleOther', rules, {})).toBe(true);
  await expect(
    isHidden('contact.titleOther', rules, { contact: { title: Title.Other } }),
  ).toBe(false);
  await expect(isHidden('businessStreetAddress', rules, {})).toBe(true);
  await expect(
    isHidden('businessStreetAddress', rules, {
      reportAddressType: ReportAddressTypeValues.Other,
    }),
  ).toBe(false);
};

const assertPaymentFields = async () => {
  const { payment } = getQuoteSteps();
  const rules = payment.hidingFields ?? {};
  await expect(
    isHidden('contactHide', rules, {
      invoiceSentTo: InvoiceSentToValues.SamePerson,
    }),
  ).toBe(true);
  await expect(
    isHidden('contactHide', rules, {
      invoiceSentTo: InvoiceSentToValues.DifferentPerson,
    }),
  ).toBe(false);
  await expect(isHidden('contact.titleOther', rules, {})).toBe(true);
  await expect(
    isHidden('contact.titleOther', rules, { contact: { title: Title.Other } }),
  ).toBe(false);
};

const assertDeliveryFields = async () => {
  const { delivery } = getQuoteSteps();
  const rules = delivery.hidingFields ?? {};
  const sameContact = { returnContactType: ReturnContactTypeValues.SamePerson };
  const newContact = {
    returnContactType: ReturnContactTypeValues.DifferentPerson,
    contact: { title: Title.Other },
  };
  await expect(isHidden('contactHide', rules, sameContact)).toBe(true);
  await expect(isHidden('contactHide', rules, newContact)).toBe(false);
  await expect(isHidden('contact.titleOther', rules, {})).toBe(true);
  await expect(isHidden('contact.titleOther', rules, newContact)).toBe(false);
  await expect(isHidden('returnAddress', rules, {})).toBe(true);
  await expect(
    isHidden('returnAddress', rules, {
      returnAddressType: ReturnAddressTypeValues.Other,
    }),
  ).toBe(false);
  await expect(isHidden('carrierName', rules, {})).toBe(true);
  await expect(
    isHidden('carrierName', rules, sampleValues['delivery-and-return']),
  ).toBe(false);
};

export const HidesQuoteFieldsWhenTheyDoNotApply = meta.story({
  play: async () => {
    await assertRecipientFields();
    await assertPaymentFields();
    await assertDeliveryFields();
  },
});
