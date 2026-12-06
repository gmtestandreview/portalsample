import { useState } from 'react';
import { Link } from 'react-router';
import { Row, Col, Table } from 'react-bootstrap';
import { useAccountState } from '../../../authentication/hooks';
import { useModalState, useModalDispatch } from '../ModalContext';
import BlockUISpinner from '../../BlockUISpinner';
import { clearBranchModalNotification } from '../../../storage/notification';
import { BranchSelectionModalMode } from './enums';
import BranchSelectorButtons from './BranchSelectorButtons';
import SecondaryButton from '../../Buttons/SecondaryButton';
import BranchTableBody from './BranchTableBody';
import SavingBranchSelectorError from './SavingBranchSelectorError';
import { useBranchSelection } from './useBranchSelection';
import { useSaveBranchSelection } from './useSaveBranchSelection';
import {
  hasDefaultOrganisationId,
  setNotification,
  showBranchModalMessage,
} from './branchSelectorHelpers';
import type { SortableBranchKey } from './branchSelectorHelpers';
import AriaModal from '../AriaModal';

const getModalTitle = (mode?: string) => {
  if (mode === BranchSelectionModalMode.SelectAndEditOrg) {
    return 'Manage your branch or location';
  }
  if (mode === BranchSelectionModalMode.RFQSelectOrg) {
    return 'Change branch/location';
  }
  return 'Select branch or location';
};

const BranchSelectorModal = () => {
  const [savingBranchSelectorError, setSavingBranchSelectorError] =
    useState(false);
  const branchModalMessage = setNotification();
  const accountState = useAccountState();
  const modalState = useModalState();
  const modalDispatch = useModalDispatch();
  const {
    isModalDataLoading,
    hasLoadError,
    branches,
    sortConfig,
    sortData,
    handleChange,
    selectedBranch,
    selectedOrganisation,
    selectedTradingName,
    selectedBranchName,
    selectedABN,
    selectedCRMGuid,
  } = useBranchSelection();
  const { isSaving, onContinueBranchSelectorModal } = useSaveBranchSelection(
    {
      selectedBranch,
      selectedOrganisation,
      selectedTradingName,
      selectedBranchName,
      selectedABN,
      selectedCRMGuid,
    },
    setSavingBranchSelectorError,
  );

  const defaultOrganisationIdSet = hasDefaultOrganisationId(
    accountState?.details?.defaultOrganisationId,
  );
  const branchSelectionModalMode = modalState?.branchSelectionModalMode;
  const title = getModalTitle(branchSelectionModalMode);

  const handleClose = () => {
    modalDispatch?.setShowBranchSelector(false);
    clearBranchModalNotification();
  };

  const getArrow = (key: SortableBranchKey) => {
    if (sortConfig.key !== key) {
      return (
        // Fix 8 — S6819: role='presentation' removed (aria-hidden already present)
        <i className='icon-chevron-up text-muted' aria-hidden='true' />
      );
    }
    return sortConfig.direction === 'asc' ? (
      // Fix 8 — S6819: role='presentation' removed
      <i className='icon-chevron-down text-primary' aria-hidden='true' />
    ) : (
      <i className='icon-chevron-up text-primary' aria-hidden='true' />
    );
  };

  return (
    <AriaModal
      isOpen={modalState?.showBranchSelector ?? false}
      onClose={handleClose}
      title={title}
      size='lg'
      testId='prompt-branchselector-modal'
      closeButton={defaultOrganisationIdSet}
      footerClassName='d-inline'
      footer={
        <BranchSelectorButtons
          showCloseButton={defaultOrganisationIdSet}
          onClose={handleClose}
          onSave={() => void onContinueBranchSelectorModal()}
        />
      }
    >
      <div>
        {branchSelectionModalMode ===
          BranchSelectionModalMode.SelectAndEditOrg && (
          <Row>
            <Col>
              <p>
                Branches or locations are available for your organisation and
                can be used to help manage NMI Services portal requests.
              </p>
              <p className='mb-0'>With this interface, you can:</p>
              <ul className='mb-4'>
                <li>
                  <strong>Change</strong>
                  {' the currently managed branch or location'}
                </li>
                <li>
                  <strong>Edit</strong>
                  {' details for any branch or location'}
                </li>
                <li>
                  <strong>Add</strong>
                  {' a new branch or location'}
                </li>
                <li>
                  <strong>Cancel</strong>
                  {' anytime without saving changes'}
                </li>
              </ul>
            </Col>
          </Row>
        )}
        {branchSelectionModalMode === BranchSelectionModalMode.RFQSelectOrg && (
          <Row>
            <Col>
              <p>
                <strong>
                  Select default branch or location name to manage
                </strong>
              </p>
            </Col>
          </Row>
        )}
        <SavingBranchSelectorError
          showError={savingBranchSelectorError || hasLoadError}
        />
        {showBranchModalMessage(branchModalMessage)}
        <Row className='mb-4'>
          <Col>
            <div>
              {/* Fix 9 — S6842: role='radiogroup' removed from fieldset (implicit group semantics) */}
              <fieldset className='w-100'>
                <legend className='h4 visually-hidden'>
                  {
                    'Select a branch or location to view currently managing, edit or add a new one for '
                  }
                </legend>
                <p>
                  {'Entity name: '}
                  <strong>{selectedOrganisation}</strong>
                </p>
                <Table
                  id='select-org-table'
                  data-testid='select-org-table'
                  className='table-sm table-responsive-stack small mb-0'
                  aria-live='off'
                >
                  <caption
                    id='caption-org-select-list'
                    className='visually-hidden'
                  >
                    Add, edit or choose your default branch/location from the
                    table list for this organisation (column headers with
                    buttons are sortable).
                  </caption>
                  <thead key='headKeyForThead'>
                    <tr className='table-active'>
                      <th
                        scope='col'
                        aria-sort={
                          sortConfig.direction === 'asc'
                            ? 'ascending'
                            : 'descending'
                        }
                        className='w-50 align-middle sortable-column'
                      >
                        <span className='visually-hidden text-nowrap'>
                          Set as default
                        </span>
                        <SecondaryButton
                          type='button'
                          data-column-index='0'
                          onClick={() => {
                            sortData('businessListName');
                          }}
                          className='btn-flat ms-2 p-0 px-2 body-text fs-6 fw-bold'
                          title='Change sort order'
                        >
                          <span className='me-2'>Branch/location name</span>
                          {/* Fix 8 — S6819: role='presentation' removed from span-wrapped <i> */}
                          <span className='sort-arrow' aria-hidden='true'>
                            {getArrow('businessListName')}
                          </span>
                        </SecondaryButton>
                      </th>
                      <th scope='col' className='w-50 align-middle text-nowrap'>
                        Location
                      </th>
                      {branchSelectionModalMode ===
                        BranchSelectionModalMode.SelectAndEditOrg && (
                        <th scope='col' className='align-middle text-nowrap'>
                          <span className='visually-hidden'>Action</span>
                        </th>
                      )}
                    </tr>
                  </thead>
                  <BranchTableBody
                    isLoading={isModalDataLoading}
                    branches={branches}
                    selectedBranch={selectedBranch}
                    showEditColumn={
                      branchSelectionModalMode ===
                      BranchSelectionModalMode.SelectAndEditOrg
                    }
                    onChange={handleChange}
                    onClose={handleClose}
                  />
                </Table>
              </fieldset>
            </div>
          </Col>
        </Row>
        {branchSelectionModalMode ===
          BranchSelectionModalMode.SelectAndEditOrg && (
          <Row>
            <Col>
              <Link
                data-testid='open-branch-add-button'
                to='/add-branch'
                className='btn btn-flat btn-tertiary'
                onClick={handleClose}
              >
                {/* Fix 10 — S6772: JSX spacing fix for icon followed by bare text */}
                <i className='icon-add fs-2 me-2' aria-hidden='true' />
                {' Add branch or location'}
              </Link>
            </Col>
          </Row>
        )}
        {isSaving && (
          <BlockUISpinner>
            <p>Saving...</p>
          </BlockUISpinner>
        )}
      </div>
    </AriaModal>
  );
};

export default BranchSelectorModal;
