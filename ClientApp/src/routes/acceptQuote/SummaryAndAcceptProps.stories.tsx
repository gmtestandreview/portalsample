import preview from '../../../../.storybook/preview';
import { http, HttpResponse } from 'msw';
import { expect } from 'storybook/test';
import {
  InvoiceSentToValues,
  ReturnContactTypeValues,
  Title,
  YesNo,
} from '../../api/web-api-client';
import type { SummaryAndAcceptStep } from '../../api/web-api-client';
import type {
  AccountInfo,
  IPublicClientApplication,
} from '@azure/msal-browser';
import type { AccountDetails } from '../../authentication/accountContext';
import { isHidden as isFieldHidden } from '../../components/forms/utils';
import { ErrorType } from '../../components/forms/WizardForm/types';
import { HttpStatusCode } from '../../types';
import summaryAndAcceptProps from './summaryAndAcceptProps';

const account = {
  homeAccountId: 'storybook-account',
  environment: 'login.microsoftonline.com',
  tenantId: 'storybook-tenant',
  username: 'taylor.nguyen@example.com',
  localAccountId: 'storybook-account',
} as AccountInfo;

const instance = {
  acquireTokenSilent: () => Promise.resolve({ accessToken: 'storybook-token' }),
} as unknown as IPublicClientApplication;

const saveState: { body: unknown } = { body: undefined };

const accountDetails = {
  organisation: 'Storybook Organisation',
  trading: 'Storybook Trading',
  branch: 'Canberra',
  homeAccountId: 'storybook-account',
  userAcceptedTermsOfUse: true,
  accountCreationCompleted: true,
  accountContactCompleted: true,
  currentTermsVersion: '1',
  organisationIsCompleted: true,
  isDefaultOrganisation: true,
  showBranchSelector: false,
} satisfies AccountDetails;

const meta = preview.meta({
  component: () => (
    <output>Quote summary step rules are checked in play.</output>
  ),
});

export const CoversSummaryAndAcceptProps = meta.story({
  play: async () => {
    const props = summaryAndAcceptProps(
      'quote-123',
      [],
      {} as never,
      accountDetails,
      [],
      'Accept quote',
    );
    const hidden = props.hidingFields;
    const hiddenValues: SummaryAndAcceptStep = {
      associatedDisputes: YesNo.No,
      reportRecipient: {
        organisationDifferent: YesNo.No,
        isRecipientMailingAddressSame: true,
        contact: { title: Title.Other },
      },
      deliveryAndReturn: {
        returnContactType: ReturnContactTypeValues.SamePerson,
        contact: { title: Title.Other },
      },
      paymentDetails: {
        invoiceSentTo: InvoiceSentToValues.SamePerson,
        contact: { title: Title.Other },
      },
      requestForQuote: { contact: { title: Title.Other } },
    };
    const shownValues: SummaryAndAcceptStep = {
      associatedDisputes: YesNo.Yes,
      reportRecipient: {
        organisationDifferent: YesNo.Yes,
        isRecipientMailingAddressSame: false,
        contact: { title: Title.Dr },
      },
      deliveryAndReturn: {
        returnContactType: ReturnContactTypeValues.DifferentPerson,
        contact: { title: Title.Dr },
      },
      paymentDetails: {
        invoiceSentTo: InvoiceSentToValues.DifferentPerson,
        contact: { title: Title.Dr },
      },
      requestForQuote: { contact: { title: Title.Dr } },
    };
    const paths = [
      'associatedDispute',
      'reportRecipient.rfqHide',
      'reportRecipient.organisationNameHide',
      'reportRecipient.contact.titleOther',
      'reportRecipient.recipientMailingAddress',
      'deliveryAndReturn.rfqHide',
      'deliveryAndReturn.contactHide',
      'deliveryAndReturn.contact.titleOther',
      'paymentDetails.rfqHide',
      'paymentDetails.contactHide',
      'paymentDetails.contact.titleOther',
      'requestForQuote.contact.titleOther',
    ];
    const hiddenResults = paths.map((path) =>
      isFieldHidden(path, hidden, hiddenValues),
    );
    const shownResults = paths.map((path) =>
      isFieldHidden(path, hidden, shownValues),
    );

    await expect(hiddenResults).toEqual([
      true,
      false,
      true,
      false,
      true,
      false,
      true,
      false,
      false,
      true,
      false,
      false,
    ]);
    await expect(shownResults).toEqual([
      false,
      true,
      false,
      true,
      false,
      true,
      false,
      true,
      true,
      false,
      true,
      true,
    ]);
    await expect(
      props.getRedirectionLocationOnError(
        HttpStatusCode.PreconditionFailed,
        ErrorType.Load,
      ),
    ).toBe('/request-for-quote/quote-123/view-summary');
    await expect(
      props.getRedirectionLocationOnError(
        HttpStatusCode.InternalServerError,
        ErrorType.Load,
      ),
    ).toBeUndefined();
    await expect(
      props.getRedirectionLocationOnError(
        HttpStatusCode.NotFound,
        ErrorType.Update,
      ),
    ).toBe('/');
    await expect(props.onSaveAndExit({}, false)).rejects.toThrow(
      'No authenticated account available to save form.',
    );
    await expect(props.onSaveAndNext({}, false)).rejects.toThrow(
      'No authenticated account available to save form.',
    );
  },
});

export const SavesCompletedSummaryAndAccept = meta.story({
  beforeEach: ({ msw }) => {
    saveState.body = undefined;
    msw.use(
      http.put(
        '/api/accept-quote/quote-123/summary-and-accept',
        async ({ request }) => {
          saveState.body = await request.json();
          return new HttpResponse(null, { status: 204 });
        },
      ),
    );
  },
  play: async () => {
    const props = summaryAndAcceptProps(
      'quote-123',
      [account],
      instance,
      accountDetails,
      [],
      'Accept quote',
    );
    const values: SummaryAndAcceptStep = {
      acceptQuotePreInfo: { quoteRequestIdNum: '123' },
    };
    await props.onSaveAndNext(values, false);
    await expect(saveState.body).toEqual({
      applicationId: 'quote-123',
      formStep: values,
      isCompletingStep: true,
    });
  },
});

export const SavesCompletedSummaryWithoutQuoteNumber = meta.story({
  beforeEach: ({ msw }) => {
    saveState.body = undefined;
    msw.use(
      http.put(
        '/api/accept-quote/quote-123/summary-and-accept',
        async ({ request }) => {
          saveState.body = await request.json();
          return new HttpResponse(null, { status: 204 });
        },
      ),
    );
  },
  play: async () => {
    const props = summaryAndAcceptProps(
      'quote-123',
      [account],
      instance,
      accountDetails,
      [],
      'Accept quote',
    );
    const values: SummaryAndAcceptStep = { acceptQuotePreInfo: {} };
    await props.onSaveAndNext(values, false);
    await expect(saveState.body).toEqual({
      applicationId: 'quote-123',
      formStep: values,
      isCompletingStep: true,
    });
    await expect(
      globalThis.sessionStorage.getItem('accepted-quote-id'),
    ).toBeNull();
  },
});

export const LoadsSummaryValues = meta.story({
  beforeEach: ({ msw }) => {
    msw.use(
      http.get('/api/accept-quote/quote-123/summary-and-accept', () =>
        HttpResponse.json({
          acceptQuotePreInfo: { quoteRequestIdNum: '123' },
        }),
      ),
    );
  },
  play: async () => {
    const props = summaryAndAcceptProps(
      'quote-123',
      [account],
      instance,
      accountDetails,
      [],
      'Accept quote',
    );
    await expect(props.loadStepValues()).resolves.toEqual({
      stepValues: {
        acceptQuotePreInfo: { quoteRequestIdNum: '123' },
      },
    });
  },
});
