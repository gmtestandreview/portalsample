import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import RhfForm from '@/components/forms/RhfForm';
import { MemoryRouter } from 'react-router';
import { describe, expect, it, vi } from 'vitest';
import type * as WebApiClientModule from '@/api/web-api-client';
import {
  ReturnAddressTypeValues,
  ReturnContactTypeValues,
  ReturnMethodValues,
  ShipmentModeValues,
  ShipmentPriorityValues,
  type DeliveryAndReturnStep,
} from '@/api/web-api-client';
import DeliveryAndReturn from '@/routes/acceptQuote/deliveryAndReturn';
import {
  deliveryAndReturnSaveValidation,
  deliveryAndReturnSubmitValidation,
} from '@/routes/acceptQuote/validation';
import { deliveryAndReturnHidingFields } from '@/routes/acceptQuote/deliveryAndReturnProps';
import SaveAndExitButton from '@/components/forms/SaveAndExitButton';
import { defined } from '../../helpers/defined';

const mocks = vi.hoisted(() => {
  const acquireTokenSilent = vi
    .fn<() => Promise<{ accessToken: string }>>()
    .mockResolvedValue({ accessToken: 'mock-token' });
  return {
    acquireTokenSilent,
    getDeliveryAndReturn: vi.fn<() => Promise<unknown>>(),
    error: vi.fn<(...args: unknown[]) => void>(),
    accounts: [{ homeAccountId: 'mock-id' }],
    instance: { acquireTokenSilent },
  };
});

vi.mock(
  import('@azure/msal-react') as unknown as string,
  () =>
    ({
      useMsal: () => ({
        instance: mocks.instance,
        accounts: mocks.accounts,
        inProgress: 'none',
      }),
      useAccount: () => ({ homeAccountId: 'mock-id' }),
    }) satisfies __ExactMockModule<__TestMockModule2>,
);

vi.mock(
  import('@/authentication/hooks') as unknown as string,
  () =>
    ({
      useAccountState: () => ({
        isLoading: false,
        details: { homeAccountId: 'mock-id' },
      }),
    }) satisfies __ExactMockModule<__TestMockModule26>,
);

vi.mock(
  import('@/api/web-api-client') as unknown as string,
  async (importOriginal) => {
    const actual = await importOriginal<typeof WebApiClientModule>();
    return {
      ...actual,
      AcceptQuoteClient: class {
        setAuthToken = vi.fn<(token: string) => void>();
        getDeliveryAndReturn = mocks.getDeliveryAndReturn;
      },
      AccountsClient: class {
        setAuthToken = vi.fn<(token: string) => void>();
      },
    } satisfies __ExactMockModule<__TestMockModule4>;
  },
);

vi.mock(
  import('@/instrumentation/AppLogger') as unknown as string,
  () =>
    ({
      default: {
        verbose: vi.fn<(...args: unknown[]) => void>(),
        error: mocks.error,
      },
    }) satisfies __ExactMockModule<__TestMockModule5>,
);

// The lookup talks to the address service; stand in a marker element.
vi.mock(
  import('@/components/Inputs/RhfAddressLookup') as unknown as string,
  () =>
    ({
      default: ({ label }: { label: string }) => (
        <div data-testid='address-lookup'>{label}</div>
      ),
    }) satisfies __ExactMockModule<__TestMockModule69>,
);

const hidingFields = deliveryAndReturnHidingFields;

const streetAddress = {
  line1: '1 Street Road',
  suburb: 'Lindfield',
  state: 'NSW',
  postcode: '2070',
};
const postalAddress = {
  line1: 'PO Box 9',
  suburb: 'Sydney',
  state: 'NSW',
  postcode: '2000',
};

interface StepHarnessProps {
  id?: string | null;
  values?: DeliveryAndReturnStep;
  onSubmit?: (values: DeliveryAndReturnStep) => void;
}

// The RHF harness uses the same hard/soft schemas and hidden field rules as the routed shell.
type TestFormValues = DeliveryAndReturnStep &
  Record<string, any> & {
    saveAndExit?: boolean;
  };

function StepHarness({
  id = 'RFQ-1',
  values = {},
  onSubmit = vi.fn<(...args: unknown[]) => void>(),
}: Readonly<StepHarnessProps>) {
  const initialValues = values as TestFormValues;
  const handleSubmit = (submitted: TestFormValues) => {
    onSubmit(submitted);
    return Promise.resolve();
  };

  return (
    <MemoryRouter>
      <RhfForm<TestFormValues>
        initialValues={initialValues}
        hidingFields={hidingFields}
        validateHard={deliveryAndReturnSubmitValidation}
        validateSoft={deliveryAndReturnSaveValidation}
        onSubmit={handleSubmit}
        onSaveAndExit={handleSubmit}
      >
        {({ onFormSubmit }) => (
          <form noValidate onSubmit={onFormSubmit}>
            <DeliveryAndReturn id={id ?? undefined} />
            <button type='submit'>Continue</button>
            <SaveAndExitButton />
          </form>
        )}
      </RhfForm>
    </MemoryRouter>
  );
}

const renderStep = (options: StepHarnessProps = {}) =>
  render(<StepHarness {...options} />);

const submittedValues = (
  onSubmit: ReturnType<typeof vi.fn<(values: DeliveryAndReturnStep) => void>>,
): DeliveryAndReturnStep => defined(onSubmit.mock.calls[0], 'submit call')[0];

const waitForLoad = () => screen.findByText(/1 Street Road/);

const resetDeliveryAndReturnBehaviorMocks = () => {
  vi.clearAllMocks();
  mocks.acquireTokenSilent.mockResolvedValue({ accessToken: 'mock-token' });
  mocks.getDeliveryAndReturn.mockResolvedValue({
    acceptQuotePreInfo: { receiptAndDispatchNA: false },
    rfqOrganisation: {
      streetAddress,
      postalAddress,
      postalAddressSameAsStreetAddress: false,
    },
  });
};

describe('deliveryAndReturn behavior: visibility', () => {
  it('shows no delivery or return fields when receipt and dispatch is not applicable', async () => {
    expect.hasAssertions();

    resetDeliveryAndReturnBehaviorMocks();

    mocks.getDeliveryAndReturn.mockResolvedValue({
      acceptQuotePreInfo: { receiptAndDispatchNA: true },
    });
    renderStep();

    await expect(
      screen.findByText(/does not require the delivery or return/i),
    ).resolves.toBeInTheDocument();
    expect(screen.queryByRole('radio')).not.toBeInTheDocument();
    expect(
      screen.queryByRole('heading', { name: /Instrument\/artefact return/ }),
    ).not.toBeInTheDocument();
  });

  it('shows the delivery and return sections otherwise', async () => {
    expect.hasAssertions();

    resetDeliveryAndReturnBehaviorMocks();

    renderStep();
    await waitForLoad();

    expect(
      screen.getByRole('heading', { name: 'Instrument/artefact delivery' }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: 'Return method' }),
    ).toBeInTheDocument();
    expect(screen.getByText(/PO Box 9/)).toBeInTheDocument();
  });

  it('shows the return contact details only for a different person', async () => {
    expect.hasAssertions();

    resetDeliveryAndReturnBehaviorMocks();

    const user = userEvent.setup();
    renderStep({
      values: { returnContactType: ReturnContactTypeValues.SamePerson },
    });
    await waitForLoad();

    expect(screen.queryByLabelText('First name')).not.toBeInTheDocument();

    await user.click(
      screen.getByRole('radio', { name: /A different return contact person/ }),
    );

    expect(screen.getByLabelText('First name')).toBeInTheDocument();

    await user.click(
      screen.getByRole('radio', { name: /The main contact person/ }),
    );

    expect(screen.queryByLabelText('First name')).not.toBeInTheDocument();
  });

  it('shows the address lookup only when Other is selected', async () => {
    expect.hasAssertions();

    resetDeliveryAndReturnBehaviorMocks();

    const user = userEvent.setup();
    renderStep();
    await waitForLoad();

    expect(screen.queryByTestId('address-lookup')).not.toBeInTheDocument();

    await user.click(screen.getByRole('radio', { name: /Other/ }));

    expect(screen.getByTestId('address-lookup')).toBeInTheDocument();

    await user.click(
      screen.getByRole('radio', { name: /Business postal address/ }),
    );

    expect(screen.queryByTestId('address-lookup')).not.toBeInTheDocument();
  });

  it('shows the carrier block only when the client will provide carrier details', async () => {
    expect.hasAssertions();

    resetDeliveryAndReturnBehaviorMocks();

    const user = userEvent.setup();
    renderStep();
    await waitForLoad();

    expect(screen.queryByLabelText('Carrier name')).not.toBeInTheDocument();

    await user.click(
      screen.getByRole('radio', { name: /Client will provide carrier/ }),
    );

    expect(screen.getByLabelText('Carrier name')).toBeInTheDocument();
    expect(screen.getByLabelText(/Packaging notes/)).toBeInTheDocument();

    await user.click(
      screen.getByRole('radio', { name: /Client to arrange when completed/ }),
    );

    expect(screen.queryByLabelText('Carrier name')).not.toBeInTheDocument();
  });

  it('logs and shows an error instead of the form when the step fails to load', async () => {
    expect.hasAssertions();

    resetDeliveryAndReturnBehaviorMocks();

    mocks.getDeliveryAndReturn.mockRejectedValue(new Error('boom'));
    renderStep();

    await waitFor(() => {
      expect(mocks.error).toHaveBeenCalledWith(
        'Failed to load AcceptQuotePreInfo',
        expect.any(Error),
        { Id: 'RFQ-1' },
      );
    });

    await expect(
      screen.findByText(/could not load your delivery and return/i),
    ).resolves.toBeInTheDocument();
    expect(screen.queryByText('Return method')).not.toBeInTheDocument();
    expect(screen.queryByTestId('address-lookup')).not.toBeInTheDocument();
  });

  it('blocks Continue and Save and exit while the step failed to load', async () => {
    expect.hasAssertions();

    resetDeliveryAndReturnBehaviorMocks();

    mocks.getDeliveryAndReturn.mockRejectedValue(new Error('boom'));
    const user = userEvent.setup();
    const onSubmit = vi.fn<(values: DeliveryAndReturnStep) => void>();
    renderStep({
      values: {
        returnContactType: ReturnContactTypeValues.SamePerson,
        returnAddressType: ReturnAddressTypeValues.BusinessAddress,
        returnMethod: ReturnMethodValues.ClientToArrange,
      },
      onSubmit,
    });
    await screen.findByText(/could not load your delivery and return/i);

    await user.click(screen.getByRole('button', { name: 'Continue' }));
    await user.click(screen.getByRole('button', { name: 'Save and exit' }));

    expect(onSubmit).not.toHaveBeenCalled();
  });

  it('allows submit again once a reload succeeds', async () => {
    expect.hasAssertions();

    resetDeliveryAndReturnBehaviorMocks();

    mocks.getDeliveryAndReturn.mockRejectedValueOnce(new Error('boom'));
    const user = userEvent.setup();
    const onSubmit = vi.fn<(values: DeliveryAndReturnStep) => void>();
    const values = {
      returnContactType: ReturnContactTypeValues.SamePerson,
      returnAddressType: ReturnAddressTypeValues.BusinessAddress,
      returnMethod: ReturnMethodValues.ClientToArrange,
    };
    const { rerender } = renderStep({ values, onSubmit });
    await screen.findByText(/could not load your delivery and return/i);

    rerender(<StepHarness id='RFQ-2' values={values} onSubmit={onSubmit} />);
    await waitForLoad();
    await user.click(screen.getByRole('button', { name: 'Continue' }));

    await waitFor(() => {
      expect(onSubmit).toHaveBeenCalledTimes(1);
    });
  });

  it('clears the loading spinner and loaded data when the id becomes undefined', async () => {
    expect.hasAssertions();

    resetDeliveryAndReturnBehaviorMocks();

    const { rerender } = renderStep();
    await waitForLoad();

    mocks.getDeliveryAndReturn.mockReturnValue(new Promise(() => undefined));
    rerender(<StepHarness id='RFQ-2' />);
    await screen.findByText('Loading...');

    rerender(<StepHarness id={null} />);

    await waitFor(() => {
      expect(screen.queryByText('Loading...')).not.toBeInTheDocument();
    });

    expect(screen.queryByText(/1 Street Road/)).not.toBeInTheDocument();
  });
});

describe('deliveryAndReturn behavior: submit, validation and reload', () => {
  it('submits typed carrier values and the customs value as displayed text', async () => {
    expect.hasAssertions();

    resetDeliveryAndReturnBehaviorMocks();

    const user = userEvent.setup();
    const onSubmit = vi.fn<(values: DeliveryAndReturnStep) => void>();
    renderStep({
      values: {
        returnContactType: ReturnContactTypeValues.SamePerson,
        returnAddressType: ReturnAddressTypeValues.BusinessAddress,
        returnMethod: ReturnMethodValues.ClientWillProvide,
      },
      onSubmit,
    });
    await waitForLoad();

    await user.type(screen.getByLabelText('Carrier name'), 'Acme Freight');
    await user.type(
      screen.getByLabelText(/Carrier account number/),
      'ACC-12345',
    );
    await user.type(screen.getByLabelText(/Carrier contact person/), 'Pat Doe');
    await user.type(
      screen.getByLabelText(/Carrier contact phone/),
      '0412345678',
    );
    await user.type(screen.getByLabelText(/Packaging notes/), 'Bubble wrap');
    await user.type(screen.getByLabelText(/Insurance notes/), 'Insured');
    await user.type(screen.getByLabelText(/Special instructions/), 'Fragile');
    await user.type(
      screen.getByLabelText(/Value for Australian Customs/),
      '1234',
    );
    await user.click(screen.getByRole('radio', { name: 'Air' }));
    await user.click(screen.getByRole('radio', { name: 'Express' }));
    await user.type(
      screen.getByLabelText(/Return organisation name/),
      'Acme Pty Ltd',
    );
    await user.click(screen.getByRole('button', { name: 'Continue' }));

    await waitFor(() => {
      expect(onSubmit).toHaveBeenCalledTimes(1);
    });

    expect(submittedValues(onSubmit)).toStrictEqual({
      returnContactType: 'SamePerson',
      returnAddressType: 'BusinessAddress',
      returnMethod: 'ClientWillProvide',
      carrierName: 'Acme Freight',
      carrierAccountNumber: 'ACC-12345',
      carrierContactPerson: 'Pat Doe',
      carrierContactPhone: '0412 345 678',
      packagingNotes: 'Bubble wrap',
      insuranceNotes: 'Insured',
      specialInstructions: 'Fragile',
      // Pins legacy behavior: NumberInput stores the displayed text, although
      // the DTO types customsValue as a number. Not an endorsement.
      customsValue: '1,234.00',
      shipmentMode: 'Air',
      shipmentPriority: 'Express',
      returnOrganisationName: 'Acme Pty Ltd',
    });
  });

  it('strips stale hidden carrier, contact and return address values before submit', async () => {
    expect.hasAssertions();

    resetDeliveryAndReturnBehaviorMocks();

    const user = userEvent.setup();
    const onSubmit = vi.fn<(values: DeliveryAndReturnStep) => void>();
    renderStep({
      values: {
        returnContactType: ReturnContactTypeValues.SamePerson,
        returnAddressType: ReturnAddressTypeValues.BusinessAddress,
        returnMethod: ReturnMethodValues.ClientToArrange,
        carrierName: 'stale',
        carrierAccountNumber: 'stale',
        carrierContactPerson: 'stale',
        carrierContactPhone: '0400000000',
        packagingNotes: 'stale',
        insuranceNotes: 'stale',
        specialInstructions: 'stale',
        customsValue: 1,
        shipmentMode: ShipmentModeValues.Road,
        shipmentPriority: ShipmentPriorityValues.Standard,
        contact: { firstName: 'stale' },
        returnAddress: { line1: 'stale' },
      },
      onSubmit,
    });
    await waitForLoad();

    await user.click(screen.getByRole('button', { name: 'Continue' }));

    await waitFor(() => {
      expect(onSubmit).toHaveBeenCalledTimes(1);
    });

    expect(submittedValues(onSubmit)).toStrictEqual({
      returnContactType: 'SamePerson',
      returnAddressType: 'BusinessAddress',
      returnMethod: 'ClientToArrange',
    });
  });

  it('keeps carrier and contact values while they are visible', async () => {
    expect.hasAssertions();

    resetDeliveryAndReturnBehaviorMocks();

    const user = userEvent.setup();
    const onSubmit = vi.fn<(values: DeliveryAndReturnStep) => void>();
    renderStep({
      values: {
        returnContactType: ReturnContactTypeValues.DifferentPerson,
        returnAddressType: ReturnAddressTypeValues.BusinessAddress,
        returnMethod: ReturnMethodValues.ClientWillProvide,
        carrierName: 'Carrier Co',
        carrierAccountNumber: 'ACC-1',
        contact: {
          firstName: 'Ada',
          lastName: 'Lovelace',
          email: 'ada@example.com',
          phone: '0400000000',
        },
      },
      onSubmit,
    });
    await waitForLoad();

    await user.click(screen.getByRole('button', { name: 'Continue' }));

    await waitFor(() => {
      expect(onSubmit).toHaveBeenCalledTimes(1);
    });

    expect(submittedValues(onSubmit)).toMatchObject({
      carrierName: 'Carrier Co',
      carrierAccountNumber: 'ACC-1',
      contact: { firstName: 'Ada' },
    });
  });

  it('submits the typed return contact for a different person', async () => {
    expect.hasAssertions();

    resetDeliveryAndReturnBehaviorMocks();

    const user = userEvent.setup();
    const onSubmit = vi.fn<(values: DeliveryAndReturnStep) => void>();
    renderStep({
      values: {
        returnContactType: ReturnContactTypeValues.DifferentPerson,
        returnMethod: ReturnMethodValues.ClientToArrange,
      },
      onSubmit,
    });
    await waitForLoad();

    await user.type(screen.getByLabelText('First name'), 'Jane');
    await user.type(screen.getByLabelText('Last name'), 'Citizen');
    await user.type(screen.getByLabelText('Business phone'), '0298765432');
    await user.type(screen.getByLabelText('Email address'), 'jane@example.com');
    await user.click(screen.getByRole('button', { name: 'Continue' }));

    await waitFor(() => {
      expect(onSubmit).toHaveBeenCalledTimes(1);
    });

    expect(submittedValues(onSubmit)).toMatchObject({
      contact: {
        firstName: 'Jane',
        lastName: 'Citizen',
        email: 'jane@example.com',
      },
    });
  });

  it('shows required messages for the carrier and contact after a failed submit', async () => {
    expect.hasAssertions();

    resetDeliveryAndReturnBehaviorMocks();

    const user = userEvent.setup();
    const onSubmit = vi.fn<(values: DeliveryAndReturnStep) => void>();
    renderStep({
      values: {
        returnContactType: ReturnContactTypeValues.DifferentPerson,
        returnMethod: ReturnMethodValues.ClientWillProvide,
        carrierName: '',
        carrierAccountNumber: '',
        contact: { firstName: '' },
      },
      onSubmit,
    });
    await waitForLoad();

    expect(screen.queryByText(/is required/)).not.toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Continue' }));

    await expect(
      screen.findByText('Carrier name is required'),
    ).resolves.toBeInTheDocument();
    expect(screen.getByText('First name is required')).toBeInTheDocument();
    expect(screen.getByLabelText('Carrier name')).toHaveAttribute(
      'aria-invalid',
      'true',
    );
    expect(onSubmit).not.toHaveBeenCalled();
  });

  it.each([
    ['packagingNotes'],
    ['insuranceNotes'],
    ['specialInstructions'],
  ] as const)('rejects %s longer than 300 characters', async (field) => {
    expect.hasAssertions();

    resetDeliveryAndReturnBehaviorMocks();

    const user = userEvent.setup();
    const onSubmit = vi.fn<(values: DeliveryAndReturnStep) => void>();
    renderStep({
      values: {
        returnMethod: ReturnMethodValues.ClientWillProvide,
        carrierName: 'Acme',
        carrierAccountNumber: 'ACC-1',
        [field]: 'x'.repeat(301),
      },
      onSubmit,
    });
    await waitForLoad();

    await user.click(screen.getByRole('button', { name: 'Continue' }));

    await expect(
      screen.findByText(/300/, { selector: '.form-validation-message' }),
    ).resolves.toBeInTheDocument();
    expect(onSubmit).not.toHaveBeenCalled();
  });

  it('rejects an invalid carrier phone number', async () => {
    expect.hasAssertions();

    resetDeliveryAndReturnBehaviorMocks();

    const user = userEvent.setup();
    const onSubmit = vi.fn<(values: DeliveryAndReturnStep) => void>();
    renderStep({
      values: {
        returnMethod: ReturnMethodValues.ClientWillProvide,
        carrierName: 'Acme',
        carrierAccountNumber: 'ACC-1',
        carrierContactPhone: '12345',
      },
      onSubmit,
    });
    await waitForLoad();

    await user.click(screen.getByRole('button', { name: 'Continue' }));

    await expect(
      screen.findByText(/phone/i, { selector: '.form-validation-message' }),
    ).resolves.toBeInTheDocument();
    expect(onSubmit).not.toHaveBeenCalled();
  });

  it('applies the soft schema to save and exit', async () => {
    expect.hasAssertions();

    resetDeliveryAndReturnBehaviorMocks();

    const user = userEvent.setup();
    const onSubmit = vi.fn<(values: DeliveryAndReturnStep) => void>();
    renderStep({
      values: {
        returnMethod: ReturnMethodValues.ClientWillProvide,
        returnContactType: ReturnContactTypeValues.DifferentPerson,
        insuranceNotes: 'x'.repeat(301),
      },
      onSubmit,
    });
    await waitForLoad();

    await user.click(screen.getByRole('button', { name: 'Save and exit' }));

    await waitFor(() => {
      expect(onSubmit).toHaveBeenCalledTimes(1);
    });

    expect(screen.queryByText(/is required/)).not.toBeInTheDocument();
  });

  it('still enforces the packaging notes limit on save and exit', async () => {
    expect.hasAssertions();

    resetDeliveryAndReturnBehaviorMocks();

    const user = userEvent.setup();
    const onSubmit = vi.fn<(values: DeliveryAndReturnStep) => void>();
    renderStep({
      values: {
        returnMethod: ReturnMethodValues.ClientWillProvide,
        packagingNotes: 'x'.repeat(301),
      },
      onSubmit,
    });
    await waitForLoad();

    await user.click(screen.getByRole('button', { name: 'Save and exit' }));

    await expect(
      screen.findByText(/300/, { selector: '.form-validation-message' }),
    ).resolves.toBeInTheDocument();
    expect(onSubmit).not.toHaveBeenCalled();
  });

  it('reinitializes the fields when the wizard loads new step data', async () => {
    expect.hasAssertions();

    resetDeliveryAndReturnBehaviorMocks();

    const { rerender } = renderStep({
      values: { returnOrganisationName: 'Old' },
    });
    await waitForLoad();

    rerender(<StepHarness values={{ returnOrganisationName: 'Loaded' }} />);

    await waitFor(() => {
      expect(screen.getByLabelText(/Return organisation name/)).toHaveValue(
        'Loaded',
      );
    });
  });
});
