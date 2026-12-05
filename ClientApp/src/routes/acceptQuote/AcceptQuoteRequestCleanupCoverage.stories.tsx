import { FormProvider, useForm } from 'react-hook-form';
import { useState } from 'react';
import { http, HttpResponse } from 'msw';
import { expect } from 'storybook/test';
import preview from '../../../../.storybook/preview';
import type { PaymentDetailsFormValues } from './paymentDetailsFormFields';
import PaymentDetails from './paymentDetails';
import ReportRecipient from './reportRecipient';
import { withPortalProviders } from '../../storybook/storybookHarness';

let paymentStarted: Promise<void> = Promise.resolve();
let reportStarted: Promise<void> = Promise.resolve();
let releasePayment: () => void = () => undefined;
let releaseReport: () => void = () => undefined;

const PendingAcceptQuoteLoads = () => {
  const methods = useForm<PaymentDetailsFormValues>();
  const [isMounted, setIsMounted] = useState(true);

  return (
    <FormProvider {...methods}>
      <button
        type='button'
        onClick={() => {
          setIsMounted(false);
        }}
      >
        Leave quote steps
      </button>
      {isMounted && (
        <>
          <PaymentDetails id='pending-payment' name='paymentDetails' />
          <ReportRecipient id='pending-recipient' name='reportRecipient' />
        </>
      )}
      {!isMounted && <p>Quote steps closed.</p>}
    </FormProvider>
  );
};

const meta = preview.meta({
  component: PendingAcceptQuoteLoads,
  decorators: [withPortalProviders],
  parameters: { layout: 'padded' },
});

export const IgnoresPaymentAndRecipientLoadsAfterUnmount = meta.story({
  beforeEach({ msw }) {
    let markPaymentStarted: () => void = () => undefined;
    let markReportStarted: () => void = () => undefined;
    paymentStarted = new Promise((resolve) => {
      markPaymentStarted = resolve;
    });
    reportStarted = new Promise((resolve) => {
      markReportStarted = resolve;
    });
    const paymentGate = new Promise<void>((resolve) => {
      releasePayment = resolve;
    });
    const reportGate = new Promise<void>((resolve) => {
      releaseReport = resolve;
    });
    msw.use(
      http.get(
        '/api/accept-quote/pending-payment/payment-details',
        async () => {
          markPaymentStarted();
          await paymentGate;
          return HttpResponse.json({});
        },
      ),
      http.get(
        '/api/accept-quote/pending-recipient/report-recipient',
        async () => {
          markReportStarted();
          await reportGate;
          return HttpResponse.json({});
        },
      ),
    );
    return () => {
      releasePayment();
      releaseReport();
    };
  },
  play: async ({ canvas, userEvent }) => {
    await canvas.findByText('Important information');
    await Promise.all([paymentStarted, reportStarted]);
    await userEvent.click(
      canvas.getByRole('button', { name: 'Leave quote steps' }),
    );
    releasePayment();
    releaseReport();
    await expect(await canvas.findByText('Quote steps closed.')).toBeVisible();
    await expect(
      canvas.queryByRole('textbox', { name: /purchase order/i }),
    ).not.toBeInTheDocument();
  },
});

export const SummaryUsesEmptyFallbackValues = meta.story({
  render: () => <PaymentDetails isSummary name='paymentDetails' />,
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole('heading', { name: 'Payment details' }),
    ).toBeVisible();
    await expect(canvas.getByText('No details added')).toBeVisible();
  },
});
