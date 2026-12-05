import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';
import {
  InvoiceSentToValues,
  ReturnAddressTypeValues,
  ReturnContactTypeValues,
  ReturnMethodValues,
  YesNo,
} from '../../api/web-api-client';
import {
  deliveryAndReturnSaveValidation,
  deliveryAndReturnSubmitValidation,
  paymentDetailsSaveValidation,
  paymentDetailsSubmitValidation,
  reportRecipientSaveValidation,
  reportRecipientSubmitValidation,
  summaryAndAcceptSaveValidation,
  summaryAndAcceptSubmitValidation,
} from './validation';

const assertReportRecipientValidation = async () => {
  await expect(reportRecipientSaveValidation.isValid({})).resolves.toBe(true);
  await expect(
    reportRecipientSubmitValidation.isValid({
      reportAddressType: ReturnAddressTypeValues.BusinessAddress,
      organisationName: 'Example organisation',
    }),
  ).resolves.toBe(true);
  await expect(
    reportRecipientSubmitValidation.isValid({
      reportAddressType: ReturnAddressTypeValues.Other,
      businessStreetAddress: {},
    }),
  ).resolves.toBe(false);
};

const assertDeliveryValidation = async () => {
  await expect(deliveryAndReturnSaveValidation.isValid({})).resolves.toBe(true);
  await expect(
    deliveryAndReturnSaveValidation.isValid({
      returnMethod: ReturnMethodValues.ClientWillProvide,
      packagingNotes: null,
    }),
  ).resolves.toBe(true);
  await expect(
    deliveryAndReturnSubmitValidation.isValid({
      returnContactType: ReturnContactTypeValues.DifferentPerson,
      contact: {},
      returnAddressType: ReturnAddressTypeValues.Other,
      returnAddress: {},
      returnMethod: ReturnMethodValues.ClientWillProvide,
      carrierName: '',
      carrierAccountNumber: '',
      carrierContactPerson: '',
      carrierContactPhone: '',
      packagingNotes: '',
      insuranceNotes: '',
      specialInstructions: '',
    }),
  ).resolves.toBe(false);
  await expect(
    deliveryAndReturnSubmitValidation.isValid({
      returnContactType: ReturnContactTypeValues.SamePerson,
      returnAddressType: ReturnAddressTypeValues.PostalAddress,
      returnMethod: ReturnMethodValues.ClientToArrange,
    }),
  ).resolves.toBe(true);
};

const assertPaymentAndAcceptanceValidation = async () => {
  await expect(paymentDetailsSaveValidation.isValid({})).resolves.toBe(true);
  await expect(
    paymentDetailsSubmitValidation.isValid({
      invoiceSentTo: InvoiceSentToValues.DifferentPerson,
      contact: {},
    }),
  ).resolves.toBe(false);
  await expect(
    paymentDetailsSubmitValidation.isValid({
      invoiceSentTo: InvoiceSentToValues.SamePerson,
      purchaseOrderNo: 'PO-123',
    }),
  ).resolves.toBe(true);
  await expect(
    summaryAndAcceptSubmitValidation.isValid({
      associatedDisputes: YesNo.Yes,
      associatedDispute: '',
      acceptanceOfQuote: false,
    }),
  ).resolves.toBe(false);
  await expect(
    summaryAndAcceptSubmitValidation.isValid({
      associatedDisputes: YesNo.No,
      acceptanceOfQuote: true,
    }),
  ).resolves.toBe(true);
  await expect(
    summaryAndAcceptSaveValidation.isValid({ associatedDisputes: YesNo.Yes }),
  ).resolves.toBe(true);
  await expect(
    summaryAndAcceptSaveValidation.isValid({ associatedDisputes: YesNo.No }),
  ).resolves.toBe(true);
};

const meta = {
  component: () => (
    <output>Accept quote validation paths are checked in play.</output>
  ),
  title: 'Routes/Accept Quote/Validation',
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const CoversValidationBranches: Story = {
  play: async () => {
    await assertReportRecipientValidation();
    await assertDeliveryValidation();
    await assertPaymentAndAcceptanceValidation();
  },
};
