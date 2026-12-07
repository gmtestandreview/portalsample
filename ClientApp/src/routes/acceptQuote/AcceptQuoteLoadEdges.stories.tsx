import preview from '../../../../.storybook/preview';
import { FormProvider, useForm } from 'react-hook-form';
import { http, HttpResponse } from 'msw';
import { expect } from 'storybook/test';
import PaymentDetails from './paymentDetails';
import type { PaymentDetailsProps } from './types';
import type { PaymentDetailsFormValues } from './paymentDetailsFormFields';
import { withPortalProviders } from '../../storybook/storybookHarness';

const PaymentDetailsWithForm = (props: Readonly<PaymentDetailsProps>) => {
  const methods = useForm<PaymentDetailsFormValues>();

  return (
    <FormProvider {...methods}>
      <PaymentDetails {...props} />
    </FormProvider>
  );
};

const paymentDetailsMeta = preview.meta({
  component: PaymentDetailsWithForm,
  decorators: [withPortalProviders],
  parameters: { layout: 'padded' },
});

export const PaymentDetailsWithoutQuoteId = paymentDetailsMeta.story({
  args: { isSummary: false },
  play: async ({ canvas }) => {
    await expect(canvas.getByText('Important information')).toBeVisible();
    await expect(
      canvas.getByText(/Invoices must be paid within 30 days/),
    ).toBeVisible();
    await expect(
      canvas.getByRole('textbox', { name: /purchase order/i }),
    ).toBeVisible();
  },
});

export const PaymentDetailsRequestFails = paymentDetailsMeta.story({
  args: { id: 'quote-error', isSummary: false },
  beforeEach: ({ msw }) => {
    msw.use(
      http.get('/api/accept-quote/quote-error/payment-details', () =>
        HttpResponse.json({}, { status: 500 }),
      ),
    );
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByText('Important information')).toBeVisible();
    await expect(
      canvas.getByText(/Invoices must be paid within 30 days/),
    ).toBeVisible();
  },
});
