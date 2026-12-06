import Row from 'react-bootstrap/Row';
import { useLocation, useParams } from 'react-router';
import { useWatch } from 'react-hook-form';
import RhfContactDetails from '../../components/forms/CommonForms/RhfContactDetails';
import RhfHidableField from '../../components/forms/RhfHidableField';
import RhfRadioButtonGroup from '../../components/Inputs/RhfRadioButtonGroup';
import { formatTradingBranchFromStrings } from '../common/helperFunctions';
import { useModalDispatch } from '../../components/modals/ModalContext';
import { YesNo } from '../../api/web-api-client';
import type { OrganisationAndContact as OrganisationAndContactValues } from '../../api/web-api-client';
import ContactInfoAlert from '../common/ContactInfoAlert';
import FormattedAbn from '../common/FormattedAbn';
import PrincipalContactSelection from '../common/PrincipalContactSelection';
import SecondaryButton from '../../components/Buttons/SecondaryButton';

/** Renders the organisation and contact details step in a quote request. */
const OrganisationAndContact = () => {
  const values = useWatch<OrganisationAndContactValues>();
  const {
    sourceReferenceId,
    abn,
    name,
    businessOrTradingName,
    branchOrLocationName,
    organisationCount,
    currentContact,
  } = values;
  const modalDispatch = useModalDispatch();
  const location = useLocation();
  const { id } = useParams();
  const rFQId = id ?? '';

  const isCorrectBranchOrLocation = values.isCorrectBranchOrLocation;

  const onShowBranchSelectorClick = (e: React.MouseEvent<HTMLElement>) => {
    e.preventDefault();
    modalDispatch?.setShowRFQSelectModal(true, rFQId, location.pathname);
  };

  const renderHelpBranch = () => (
    <>
      Please use the &quot;Change branch/location&quot; below to change this
      request before proceeding. The updated branch/location selection will also
      be used for your dashboard view.
    </>
  );

  const renderHelpIsCorrectBranchOrLocation = () => (
    <>
      Please ensure you are using the correct branch/location.
      <br aria-hidden='true' />
      <span className='visually-hidden'>{renderHelpBranch()}</span>
    </>
  );

  return (
    <>
      <ContactInfoAlert>
        <p className='mb-0'>
          <strong>Important information</strong>
        </p>
        <p>
          The Entity, Business, Branch and/or location name can be used to help
          you group your NMI Service portal requests for simplified management.
          Ensure you are using the correct branch/location.
        </p>
        {!!sourceReferenceId && (
          <p>
            This &quot;Recalibration Request&quot; is prefilled based on the
            previous original quote request. Please review and update if any
            changes are required prior to submitting the new request.
          </p>
        )}
      </ContactInfoAlert>

      <Row className='mb-4'>
        <h2 id='orgDetails' className='mb-0'>
          Organisation details
        </h2>
      </Row>
      <Row className='mb-4'>
        <h2 className='h2 text-body mb-0' aria-describedby='orgABN'>
          <span className='d-block mb-1 fs-5 fw-normal'>
            {'Currently managing '}
          </span>
          <span className='d-block text-break'>
            {formatTradingBranchFromStrings(
              businessOrTradingName ?? '',
              branchOrLocationName ?? '',
            )}
          </span>
          <span className='d-block text-break'>{name}</span>
          <FormattedAbn value={abn} />
          <span className='visually-hidden'>{abn?.split('').join(' ')}</span>
        </h2>
      </Row>
      {Number.parseInt(String(organisationCount ?? ''), 10) > 1 && (
        <Row className='mb-4'>
          <RhfRadioButtonGroup
            legend='Are you creating this request for the correct branch or location above?'
            name='isCorrectBranchOrLocation'
            id='q-isCorrectBranchOrLocation'
            containerClassName='mb-1'
            inlineHelp={renderHelpIsCorrectBranchOrLocation()}
            options={[
              {
                label: 'Yes, this is the correct branch/location',
                descriptor: '',
                value: 'Yes',
                id: 'isCorrectBranchOrLocation-Yes',
              },
              {
                label:
                  'No, update this request to use a different branch/location.',
                descriptor: (
                  <span className='body-mini-text' aria-hidden='true'>
                    {renderHelpBranch()}
                  </span>
                ),
                value: 'No',
                id: 'isCorrectBranchOrLocation-No',
              },
            ]}
          />
          <div className='mb-4 px-5'>
            <SecondaryButton
              type='button'
              data-testid='open-manage-branch-division-button'
              role='button'
              onClick={onShowBranchSelectorClick}
              className='btn-link ms-2'
              disabled={isCorrectBranchOrLocation !== YesNo.No}
            >
              Change branch/location
            </SecondaryButton>
          </div>
        </Row>
      )}
      <Row className='mb-4'>
        <h2 className=''>Contact information</h2>
        <PrincipalContactSelection
          legend='Who is the main contact person for this request?'
          name='isPrincipalContact'
          id='q-isPrincipalContact'
          optionIdPrefix='isPrincipalContact'
          currentContactDetails={
            <>
              {currentContact?.title} {currentContact?.firstName}{' '}
              {currentContact?.lastName}
              <br />
              {currentContact?.email}
              <br />
            </>
          }
        />
        <RhfHidableField name='principalContactHide'>
          <RhfContactDetails key='contact' name='contact' />
        </RhfHidableField>
      </Row>
    </>
  );
};

export default OrganisationAndContact;
