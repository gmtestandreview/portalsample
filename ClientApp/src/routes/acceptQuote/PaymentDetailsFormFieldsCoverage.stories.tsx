import { useEffect } from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import preview from '../../../../.storybook/preview';
import { expect } from 'storybook/test';
import { InvoiceSentToValues, Title } from '../../api/web-api-client';
import type { PaymentDetailsFormValues } from './paymentDetailsFormFields';
import PaymentDetailsFormFields from './paymentDetailsFormFields';

const PaymentDetailsFormScenario = () => {
  const methods = useForm<PaymentDetailsFormValues>({
    defaultValues: {
      purchaseOrderNo: '  PO-123  ',
      invoiceSentTo: InvoiceSentToValues.DifferentPerson,
      contact: {
        title: Title.Other,
        phone: '02 5555 0100',
        mobile: '0400 555 010',
      },
    },
  });

  useEffect(() => {
    methods.setError('purchaseOrderNo', {
      type: 'manual',
      message: 'Purchase order needs review.',
    });
    methods.setError('contact.title', {
      type: 'manual',
      message: 'Choose a title.',
    });
    methods.setError('contact.phone', {
      type: 'manual',
      message: 'Phone needs review.',
    });
    methods.setError('contact.mobile', {
      type: 'manual',
      message: 'Mobile needs review.',
    });
  }, [methods]);

  return (
    <FormProvider {...methods}>
      <form
        onSubmit={(event) => {
          void methods.handleSubmit(() => undefined)(event);
        }}
      >
        <PaymentDetailsFormFields quotationId='Q-2024-123' />
        <button type='submit'>Review payment details</button>
      </form>
    </FormProvider>
  );
};

const meta = preview.meta({
  component: PaymentDetailsFormScenario,
  parameters: { layout: 'padded' },
});

export const ShowsOptionalContactErrors = meta.story({
  play: async ({ canvas, userEvent }) => {
    const purchaseOrderNumber = canvas.getByRole('textbox', {
      name: 'Purchase Order (PO) number (optional)',
    });
    await userEvent.click(purchaseOrderNumber);
    await userEvent.tab();
    await userEvent.click(canvas.getByLabelText('Title (optional)'));
    await userEvent.tab();
    await userEvent.click(
      canvas.getByRole('textbox', { name: 'Business phone (optional)' }),
    );
    await userEvent.tab();
    await userEvent.click(
      canvas.getByRole('textbox', { name: 'Mobile phone (optional)' }),
    );
    await userEvent.tab();
    await expect(purchaseOrderNumber).toHaveValue('PO-123');
    await expect(
      await canvas.findByText('Purchase order needs review.'),
    ).toBeVisible();
    await expect(await canvas.findByText('Choose a title.')).toBeVisible();
    await expect(await canvas.findByText('Phone needs review.')).toBeVisible();
    await expect(await canvas.findByText('Mobile needs review.')).toBeVisible();
    await expect(
      canvas.getByRole('textbox', { name: 'If "Other"' }),
    ).toBeVisible();
  },
});
