import { useEffect, useRef, useState } from 'react';
import { useMsal } from '@azure/msal-react';
import { useParams } from 'react-router';
import useBodyClass from '../../components/Utilities/useBodyClass';
import type { SummaryProps } from './types';
import RhfWizardForm from '../../components/forms/WizardForm/RhfWizardForm';
import WizardStep from '../../components/forms/WizardForm/WizardStep';
import viewRequestForQuoteSummaryProps from './viewRequestForQuoteSummaryProps';
import RequestForQuoteSummary from './requestForQuoteSummary';
import type { WizardFormProps } from '../../components/forms/WizardForm/types';
import { useAccountState } from '../../authentication/hooks';
import { RequestForQuoteClient } from '../../api/web-api-client';
import type { FormStepStatusDto } from '../../api/web-api-client';
import { silentRequestFor } from '../../authentication/silentRequest';
import BlockUISpinner from '../../components/BlockUISpinner';
import AppLogger from '../../instrumentation/AppLogger';

const bannerTitle = 'Testing and calibration service - Request for quote';

/** Loads and displays an existing request-for-quote summary. */
const ViewRequestForQuoteSummary = ({
  isSubmitted: _isSubmitted,
}: Readonly<SummaryProps>) => {
  const { accounts, instance } = useMsal();
  const { id } = useParams();
  const account = useAccountState();

  useBodyClass('summary');

  const requestForQuoteWizardProps: WizardFormProps = {
    locationOnCompletion: '/dashboard',
    previousButtonTitle: 'Back to dashboard',
    canSaveDraft: false,
    showSaveAndNextButton: false,
    showGoToDashboardButton: true,
    locationAfterExit: '/dashboard',
  };

  const isLoadingRef = useRef(false);
  const [statuses, setStatuses] = useState<FormStepStatusDto[]>();

  useEffect(() => {
    const loadApplicationSteps = async () => {
      try {
        if (accounts.length > 0 && id !== undefined) {
          const client = new RequestForQuoteClient();
          const tokenResult = await instance.acquireTokenSilent(
            silentRequestFor(accounts[0]),
          );
          client.setAuthToken(tokenResult.accessToken);
          const result = await client.getStepStatuses(id);
          setStatuses(result);
        }
      } catch (e) {
        AppLogger.error('Failed to retrieve step statuses', e as Error, {
          Id: id,
        });
      }
    };
    if (!isLoadingRef.current) {
      void loadApplicationSteps();
    }
    return () => {
      isLoadingRef.current = true;
    };
  }, [accounts, id, instance, isLoadingRef]);

  const accountDetails = account?.details;
  return statuses !== undefined && id !== undefined && accountDetails ? (
    <RhfWizardForm {...requestForQuoteWizardProps}>
      <WizardStep
        {...viewRequestForQuoteSummaryProps(
          id,
          accounts,
          instance,
          accountDetails,
          statuses,
          bannerTitle,
        )}
      >
        <RequestForQuoteSummary name='' isSubmitted />
      </WizardStep>
    </RhfWizardForm>
  ) : (
    <BlockUISpinner>
      <p>Loading...</p>
    </BlockUISpinner>
  );
};

export default ViewRequestForQuoteSummary;
