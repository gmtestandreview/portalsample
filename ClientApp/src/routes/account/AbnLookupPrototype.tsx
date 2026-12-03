import { type ComponentProps, useId, useState } from 'react';
import { AlertInfo, AlertWarning } from '../../components/Alert';
import PrimaryButton from '../../components/Buttons/PrimaryButton';
import SecondaryButton from '../../components/Buttons/SecondaryButton';

const SAMPLE_ABN = '00 000 000 000';
const ORIGINAL_ENTITY_NAME = 'Example Measurement Pty Ltd';
const STREET_ADDRESS = '10 Example Street, Canberra ACT 2601';
const POSTAL_SUGGESTION = 'PO Box 42, Canberra ACT 2601';
const SAMPLE_PROFILE = {
  name: 'Alex Taylor',
  email: 'alex.taylor@example.com',
  phone: '02 5550 0100',
};

const REGISTRY_RESULTS = {
  activeMatch: { status: 'Active', entityName: ORIGINAL_ENTITY_NAME },
  changedName: { status: 'Active', entityName: 'Example Calibration Pty Ltd' },
  cancelled: { status: 'Cancelled', entityName: ORIGINAL_ENTITY_NAME },
} as const;

type RegistryScenario = keyof typeof REGISTRY_RESULTS;
type Scenario = RegistryScenario | 'unavailable';
type PrototypeProps = Readonly<{ scenario: Scenario }>;
type TextFieldProps = Readonly<
  { label: string } & Pick<
    ComponentProps<'input'>,
    'type' | 'defaultValue' | 'readOnly' | 'value' | 'onChange'
  >
>;

function TextField({ label, ...inputProps }: TextFieldProps) {
  const id = useId();
  return (
    <div className='mb-3'>
      <label className='form-label' htmlFor={id}>
        {label}
      </label>
      <input className='form-control' id={id} {...inputProps} />
    </div>
  );
}

function LookupSummary({ scenario }: PrototypeProps) {
  if (scenario === 'unavailable') {
    return <AlertWarning>ABN lookup is unavailable</AlertWarning>;
  }
  const { status, entityName } = REGISTRY_RESULTS[scenario];
  return (
    <dl>
      <dt>ABN status</dt>
      <dd>{status}</dd>
      <dt>Registry entity name</dt>
      <dd>{entityName}</dd>
    </dl>
  );
}

const CONFIRMATIONS = {
  changedName: {
    label: 'Confirm the registry entity name',
    warning: `Previous entity name: ${ORIGINAL_ENTITY_NAME}`,
  },
  cancelled: {
    label: 'Acknowledge the cancelled ABN',
    warning: 'Review the cancelled ABN before continuing.',
  },
};

function RegistryConfirmation({
  scenario,
  onChange,
}: Readonly<{
  scenario: keyof typeof CONFIRMATIONS;
  onChange: (checked: boolean) => void;
}>) {
  const { label, warning } = CONFIRMATIONS[scenario];
  return (
    <div className='mb-3'>
      <AlertWarning>{warning}</AlertWarning>
      <label>
        <input
          type='checkbox'
          className='me-2'
          onChange={(event) => onChange(event.currentTarget.checked)}
        />
        {label}
      </label>
    </div>
  );
}

function PostalAddressSuggestion() {
  const [postalAddress, setPostalAddress] = useState('');
  return (
    <div className='mb-3'>
      <TextField
        label='Street address'
        defaultValue={STREET_ADDRESS}
        readOnly
      />
      <TextField
        label='Postal address'
        value={postalAddress}
        onChange={(event) => setPostalAddress(event.currentTarget.value)}
      />
      <p className='mt-3 mb-1'>Suggested postal address (optional)</p>
      <p>{POSTAL_SUGGESTION}</p>
      <SecondaryButton onClick={() => setPostalAddress(POSTAL_SUGGESTION)}>
        Use suggested postal address
      </SecondaryButton>
    </div>
  );
}

function focusHeading(heading: HTMLHeadingElement | null) {
  heading?.focus();
}

function ContactDetails() {
  return (
    <section>
      <h2 tabIndex={-1} ref={focusHeading}>
        Contact details
      </h2>
      <TextField label='Contact name' defaultValue={SAMPLE_PROFILE.name} />
      <TextField
        label='Email address'
        type='email'
        defaultValue={SAMPLE_PROFILE.email}
      />
      <TextField
        label='Phone number'
        type='tel'
        defaultValue={SAMPLE_PROFILE.phone}
      />
    </section>
  );
}

function LookupResultFields({
  scenario,
  onReadyChange,
}: PrototypeProps & Readonly<{ onReadyChange: (isReady: boolean) => void }>) {
  if (scenario === 'activeMatch') return <PostalAddressSuggestion />;
  if (scenario === 'unavailable') {
    return (
      <TextField
        label='Entity name'
        onChange={(event) =>
          onReadyChange(event.currentTarget.value.trim() !== '')
        }
      />
    );
  }
  return <RegistryConfirmation scenario={scenario} onChange={onReadyChange} />;
}

function LookupResult({
  scenario,
  onContinue,
}: PrototypeProps & Readonly<{ onContinue: () => void }>) {
  const [canContinue, setCanContinue] = useState(scenario === 'activeMatch');
  return (
    <>
      <h3 tabIndex={-1} ref={focusHeading}>
        Lookup result
      </h3>
      <LookupSummary scenario={scenario} />
      <LookupResultFields scenario={scenario} onReadyChange={setCanContinue} />
      <PrimaryButton disabled={!canContinue} onClick={onContinue}>
        Continue
      </PrimaryButton>
    </>
  );
}

function LookupIntroduction() {
  return (
    <>
      <h2>ABN lookup prototype</h2>
      <AlertInfo>Simulated ABN lookup using sample data.</AlertInfo>
      <TextField
        label='Australian Business Number (ABN)'
        defaultValue={SAMPLE_ABN}
        readOnly
      />
    </>
  );
}

function LookupFlow({ scenario }: PrototypeProps) {
  const [step, setStep] = useState<'lookup' | 'result' | 'contact'>('lookup');
  if (step === 'contact') return <ContactDetails />;
  return (
    <section>
      <LookupIntroduction />
      {step === 'lookup' ? (
        <PrimaryButton onClick={() => setStep('result')}>
          Look up ABN
        </PrimaryButton>
      ) : (
        <LookupResult
          scenario={scenario}
          onContinue={() => setStep('contact')}
        />
      )}
    </section>
  );
}

export function AbnLookupPrototype({ scenario }: PrototypeProps) {
  return <LookupFlow key={scenario} scenario={scenario} />;
}
