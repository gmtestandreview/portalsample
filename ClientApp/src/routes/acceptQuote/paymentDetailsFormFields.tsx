import type { ReactNode } from 'react';
import { useController, useFormContext, useWatch } from 'react-hook-form';
import {
  InvoiceSentToValues,
  Title,
  type PaymentDetailsStep,
} from '../../api/web-api-client';
import { PatternFormatFixed } from '../../components/Inputs/RhfNumberInput/types';
import { getPhoneNumberFormat } from '../../components/Inputs/RhfNumberInput/phoneFormat';

export type PaymentDetailsFormValues = PaymentDetailsStep & {
  saveAndExit?: boolean;
};

interface TextFieldProps {
  name:
    | 'purchaseOrderNo'
    | 'contact.titleOther'
    | 'contact.firstName'
    | 'contact.lastName'
    | 'contact.role'
    | 'contact.email';
  label: string;
  placeholder?: string;
  inlineHelp?: ReactNode;
}

const RhfTextField = ({
  name,
  label,
  placeholder,
  inlineHelp,
}: Readonly<TextFieldProps>) => {
  const { control } = useFormContext<PaymentDetailsFormValues>();
  const { field, fieldState, formState } = useController({ control, name });
  const helpId = inlineHelp ? `help-${name}` : undefined;
  const validationMessageId = `${name}-validation-msg`;
  const showError =
    (fieldState.isTouched || formState.isSubmitted) &&
    fieldState.error?.message;

  return (
    <div className='form-field-container'>
      <label className='form-label' htmlFor={name}>
        {label}
      </label>
      {inlineHelp ? (
        <p id={helpId} className='form-text contextual-help'>
          {inlineHelp}
        </p>
      ) : null}
      <input
        id={name}
        {...field}
        className={`form-control form-field form-text-input${showError ? ' is-invalid' : ''}`}
        value={field.value ?? ''}
        placeholder={placeholder}
        aria-invalid={!!showError}
        aria-describedby={showError ? validationMessageId : helpId}
        onBlur={() => {
          field.onChange((field.value ?? '').trim());
          field.onBlur();
        }}
      />
      {showError && (
        <div
          className='invalid-feedback form-validation-message'
          id={validationMessageId}
        >
          {fieldState.error?.message}
        </div>
      )}
    </div>
  );
};

const invoiceOptions = [
  {
    label: 'The main contact person for this request',
    value: InvoiceSentToValues.SamePerson,
    id: 'invoiceSentTo-SamePerson',
  },
  {
    label: 'A different invoice contact person',
    value: InvoiceSentToValues.DifferentPerson,
    id: 'invoiceSentTo-DifferentPerson',
  },
];

const RhfInvoiceContactChoice = () => {
  const { control } = useFormContext<PaymentDetailsFormValues>();
  const { field } = useController({
    control,
    name: 'invoiceSentTo',
  });

  return (
    <fieldset>
      <legend id='q-invoiceSentTo'>
        The invoice will be sent to the following contact
      </legend>
      <div id='invoiceSentTo' className='form-field-container' tabIndex={-1}>
        {invoiceOptions.map((option) => (
          <div className='radio-button' key={option.value}>
            <input
              ref={field.ref}
              name={field.name}
              type='radio'
              id={option.id}
              value={option.value}
              checked={field.value === option.value}
              onChange={() => {
                field.onChange(option.value);
              }}
              onBlur={field.onBlur}
            />
            <label
              htmlFor={option.id}
              data-testid={option.id}
              className='form-field'
            >
              {option.label}
            </label>
          </div>
        ))}
      </div>
    </fieldset>
  );
};

const titleOptions = Object.values(Title).map((value) => ({
  value,
  displayText: value.replace(/([A-Z])/g, ' $1').trim(),
}));

const RhfTitleField = () => {
  const { control } = useFormContext<PaymentDetailsFormValues>();
  const { field, fieldState, formState } = useController({
    control,
    name: 'contact.title',
  });
  const validationMessageId = 'contact.title-validation-msg';
  const showError =
    (fieldState.isTouched || formState.isSubmitted) &&
    fieldState.error?.message;

  return (
    <div className='form-field-container'>
      <label className='form-label' htmlFor='contact.title'>
        Title (optional)
      </label>
      <div className='d-grid gap-2'>
        <select
          id='contact.title'
          {...field}
          value={field.value ?? ''}
          className={`form-control form-field form-select${showError ? ' is-invalid' : ''}`}
          aria-invalid={!!showError}
          aria-describedby={showError ? validationMessageId : undefined}
        >
          <option value=''>Please select</option>
          {titleOptions.map((option) => (
            <option value={option.value} key={option.value}>
              {option.displayText}
            </option>
          ))}
        </select>
        {showError && (
          <div
            className='invalid-feedback form-validation-message'
            id={validationMessageId}
          >
            {fieldState.error?.message}
          </div>
        )}
      </div>
    </div>
  );
};

interface PhoneFieldProps {
  name: 'contact.phone' | 'contact.mobile';
  label: string;
  format: string | ((value: string | null | undefined) => string);
}

const RhfPhoneField = ({ name, label, format }: Readonly<PhoneFieldProps>) => {
  const { control } = useFormContext<PaymentDetailsFormValues>();
  const { field, fieldState, formState } = useController({ control, name });
  const validationMessageId = `${name}-validation-msg`;
  const showError =
    (fieldState.isTouched || formState.isSubmitted) &&
    fieldState.error?.message;
  const resolvedFormat =
    typeof format === 'function' ? format(field.value) : format;
  const { ref, ...fieldProps } = field;

  return (
    <div className='form-field-container'>
      <label className='form-label' htmlFor={name}>
        {label}
      </label>
      <PatternFormatFixed
        {...fieldProps}
        id={name}
        getInputRef={ref}
        type='text'
        className={`form-control form-field form-text-input mb-0${showError ? ' is-invalid' : ''}`}
        value={field.value ?? ''}
        format={resolvedFormat}
        aria-invalid={!!showError}
        aria-describedby={showError ? validationMessageId : undefined}
      />
      {showError && (
        <div
          className='invalid-feedback form-validation-message'
          id={validationMessageId}
        >
          {fieldState.error?.message}
        </div>
      )}
    </div>
  );
};

const RhfInvoiceContact = () => {
  const { control } = useFormContext<PaymentDetailsFormValues>();
  const selectedTitle = useWatch({ control, name: 'contact.title' });

  return (
    <div>
      <div className='row'>
        <div className='col col-md-6'>
          <RhfTitleField />
        </div>
        <div className='col col-md-6'>
          {selectedTitle === Title.Other && (
            <RhfTextField
              name='contact.titleOther'
              label='If "Other"'
              placeholder='Please enter title'
            />
          )}
        </div>
      </div>
      <div className='row'>
        <div className='col'>
          <RhfTextField
            name='contact.firstName'
            label='First name (optional)'
          />
        </div>
      </div>
      <div className='row'>
        <div className='col'>
          <RhfTextField name='contact.lastName' label='Last name (optional)' />
        </div>
      </div>
      <div className='row'>
        <div className='col'>
          <RhfTextField name='contact.role' label='Role (optional)' />
        </div>
      </div>
      <div className='row'>
        <div className='col'>
          <RhfPhoneField
            name='contact.phone'
            label='Business phone (optional)'
            format={getPhoneNumberFormat}
          />
        </div>
      </div>
      <div className='row'>
        <div className='col'>
          <RhfPhoneField
            name='contact.mobile'
            label='Mobile phone (optional)'
            format='#### ### ###'
          />
        </div>
      </div>
      <div className='row'>
        <div className='col'>
          <RhfTextField name='contact.email' label='Email address' />
        </div>
      </div>
    </div>
  );
};

interface PaymentDetailsFormFieldsProps {
  /** Quote identifier included in purchase-order help text when available. */
  quotationId?: string | undefined;
}

const PaymentDetailsFormFields = ({
  quotationId,
}: Readonly<PaymentDetailsFormFieldsProps>) => {
  const { control } = useFormContext<PaymentDetailsFormValues>();
  const invoiceSentTo = useWatch({ control, name: 'invoiceSentTo' });

  return (
    <>
      <div className='row mb-4'>
        <RhfTextField
          label='Purchase Order (PO) number (optional)'
          name='purchaseOrderNo'
          placeholder='Enter purchase order number'
          inlineHelp={
            <>
              Purchase order can be provided at a later date.{' '}
              <span className='d-block pt-1'>
                Your NMI Quotation ID{quotationId && ` ${quotationId}`}
              </span>
            </>
          }
        />
        <RhfInvoiceContactChoice />
      </div>
      {invoiceSentTo !== InvoiceSentToValues.SamePerson && (
        <div className='row mb-4'>
          <h2>Invoice contact person</h2>
          <RhfInvoiceContact />
        </div>
      )}
    </>
  );
};

export default PaymentDetailsFormFields;
