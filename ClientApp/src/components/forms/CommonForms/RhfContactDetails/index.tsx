import { Col, Form, Row } from 'react-bootstrap';
import { useWatch } from 'react-hook-form';
import type { ContactDto } from '../../../../api/web-api-client';
import { prefixedPropertyOf } from '../../../../utils';
import RhfSelectInput from '../../../Inputs/RhfSelectInput';
import RhfTextInput from '../../../Inputs/RhfTextInput';
import RhfNumberInput from '../../../Inputs/RhfNumberInput';
import RhfHidableField from '../../RhfHidableField';
import { getTitles } from '../titleOptions';

export interface ContactDetailsProps {
  /** React Hook Form path to the contact object; its fields include `title`, `titleOther`, `firstName`, `lastName`, `role`, `phone`, `mobile`, and `email`. */
  name: string;
  /** Shows read-only contact values; an empty-string contact value displays `No details added`. */
  isSummary?: boolean | undefined;
  /** Label for the title field. Defaults to `Title (optional)`. */
  titleLabel?: string;
  /** Label for the first-name field. Defaults to `First name`. */
  firstNameLabel?: string;
  /** Label for the last-name field. Defaults to `Last name`. */
  lastNameLabel?: string;
  /** Label for the role field. Defaults to `Role (optional)`. */
  roleLabel?: string;
  /** Label for the business-phone field. Defaults to `Business phone`. */
  businessPhoneLabel?: string;
  /** Label for the mobile-phone field. Defaults to `Mobile phone`. */
  mobilePhoneLabel?: string;
  /** Label for the email-address field. Defaults to `Email address`. */
  emailAddressLabel?: string;
}

const PHONE_FORMAT = 'checkPhoneFormat';
const MOBILE_FORMAT = '#### ### ###';

type FieldProps = Readonly<Required<Omit<ContactDetailsProps, 'isSummary'>>>;
type RhfFormValues = Record<string, unknown>;

const ContactDetailsSummary = ({
  name,
  titleLabel,
  firstNameLabel,
  lastNameLabel,
  roleLabel,
  businessPhoneLabel,
  mobilePhoneLabel,
  emailAddressLabel,
}: FieldProps) => {
  const getName = prefixedPropertyOf<ContactDto>(name);
  const title = useWatch<RhfFormValues>({ name: getName('title') });

  return (
    <>
      <RhfSelectInput
        name={getName('title')}
        label={titleLabel}
        options={getTitles()}
        isSummary
        addBlank
      />
      {title === '' ? (
        <RhfTextInput name='titleEmpty' label={titleLabel} isSummary />
      ) : null}
      <RhfHidableField name={getName('titleOther')}>
        <RhfTextInput
          name={getName('titleOther')}
          label='Title, if "Other"'
          isSummary
        />
      </RhfHidableField>
      <RhfTextInput
        name={getName('firstName')}
        label={firstNameLabel}
        isSummary
      />
      <RhfTextInput
        name={getName('lastName')}
        label={lastNameLabel}
        isSummary
      />
      <RhfTextInput name={getName('role')} label={roleLabel} isSummary />
      <RhfNumberInput
        name={getName('phone')}
        label={businessPhoneLabel}
        isSummary
        format={PHONE_FORMAT}
      />
      <RhfNumberInput
        name={getName('mobile')}
        label={mobilePhoneLabel}
        isSummary
        format={MOBILE_FORMAT}
      />
      <RhfTextInput
        name={getName('email')}
        label={emailAddressLabel}
        isSummary
      />
    </>
  );
};

const ContactDetailsSummaryGate = (props: FieldProps) => {
  const contact = useWatch<RhfFormValues>({ name: props.name });
  return contact === '' ? (
    <span>No details added</span>
  ) : (
    <ContactDetailsSummary {...props} />
  );
};

const ContactDetailsEdit = ({
  name,
  titleLabel,
  firstNameLabel,
  lastNameLabel,
  roleLabel,
  businessPhoneLabel,
  mobilePhoneLabel,
  emailAddressLabel,
}: FieldProps) => {
  const getName = prefixedPropertyOf<ContactDto>(name);

  return (
    <Form.Group>
      <Row>
        <Col md={6}>
          <RhfSelectInput
            name={getName('title')}
            label={titleLabel}
            options={getTitles()}
            addBlank
          />
        </Col>
        <Col md={6}>
          <RhfHidableField name={getName('titleOther')}>
            <RhfTextInput
              name={getName('titleOther')}
              label='If "Other"'
              placeholder='Please enter title'
            />
          </RhfHidableField>
        </Col>
      </Row>
      <Row>
        <Col>
          <RhfTextInput name={getName('firstName')} label={firstNameLabel} />
        </Col>
      </Row>
      <Row>
        <Col>
          <RhfTextInput name={getName('lastName')} label={lastNameLabel} />
        </Col>
      </Row>
      <Row>
        <Col>
          <RhfTextInput name={getName('role')} label={roleLabel} />
        </Col>
      </Row>
      <Row>
        <Col>
          <RhfNumberInput
            name={getName('phone')}
            label={businessPhoneLabel}
            format={PHONE_FORMAT}
          />
        </Col>
      </Row>
      <Row>
        <Col>
          <RhfNumberInput
            name={getName('mobile')}
            label={mobilePhoneLabel}
            format={MOBILE_FORMAT}
          />
        </Col>
      </Row>
      <Row>
        <Col>
          <RhfTextInput name={getName('email')} label={emailAddressLabel} />
        </Col>
      </Row>
    </Form.Group>
  );
};

/**
 * React Hook Form counterpart of `ContactDetails`. It reads the form through
 * `useWatch` and the RHF inputs, so it must render inside a `FormProvider`
 * (and an `RhfHiddenRulesProvider` for the "Other" title rule).
 */
const RhfContactDetails = ({
  name,
  isSummary,
  titleLabel = 'Title (optional)',
  firstNameLabel = 'First name',
  lastNameLabel = 'Last name',
  roleLabel = 'Role (optional)',
  businessPhoneLabel = 'Business phone',
  mobilePhoneLabel = 'Mobile phone',
  emailAddressLabel = 'Email address',
}: Readonly<ContactDetailsProps>) => {
  const fieldProps: FieldProps = {
    name,
    titleLabel,
    firstNameLabel,
    lastNameLabel,
    roleLabel,
    businessPhoneLabel,
    mobilePhoneLabel,
    emailAddressLabel,
  };

  return isSummary ? (
    <ContactDetailsSummaryGate {...fieldProps} />
  ) : (
    <ContactDetailsEdit {...fieldProps} />
  );
};

export default RhfContactDetails;
