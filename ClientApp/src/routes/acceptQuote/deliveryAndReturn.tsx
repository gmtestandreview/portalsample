import { useMsal } from '@azure/msal-react';
import { Col, Row } from 'react-bootstrap';
import { AlertError } from '../../components/Alert';
import { use, useEffect, useState } from 'react';
import { AcceptQuoteClient } from '../../api/web-api-client';
import type {
  AddressDetailsDto,
  DeliveryAndReturnStep,
} from '../../api/web-api-client';
import type { DeliveryAndReturnProps } from './types';
import { createAuthenticatedClient } from '../../authentication/authenticatedClient';
import { useAccountState } from '../../authentication/hooks';
import { RhfFormApiContext } from '../../components/forms/RhfForm/rhfFormApiContext';
import MailingLabel from '../../components/Utilities/mailingLabel';
import AppLogger from '../../instrumentation/AppLogger';
import DeliveryInstructions from '../../components/Utilities/deliveryInstructions';
import DeliveryAndReturnFormFields from './deliveryAndReturnFormFields';
import DeliveryAndReturnSummary from './summary/DeliveryAndReturnSummary';
import AcceptQuoteStepInfo from './AcceptQuoteStepInfo';
import NoDeliveryInfoPanel from '../common/NoDeliveryInfoPanel';
import { runIfRequestActive } from './deliveryAndReturnHelpers';

interface LoadedDeliveryAndReturn {
  step: DeliveryAndReturnStep;
  streetAddress: AddressDetailsDto | undefined;
  postalAddress: AddressDetailsDto | undefined;
}

const toLoaded = (step: DeliveryAndReturnStep): LoadedDeliveryAndReturn => {
  const organisation = step.rfqOrganisation;
  return {
    step,
    streetAddress: organisation?.streetAddress,
    postalAddress: organisation?.postalAddressSameAsStreetAddress
      ? organisation.streetAddress
      : organisation?.postalAddress,
  };
};

const DeliveryAndReturn = (props: Readonly<DeliveryAndReturnProps>) => {
  const { isSummary, id } = props;
  const { accounts, instance } = useMsal();
  const [isLoading, setIsLoading] = useState(false);
  const [loadFailed, setLoadFailed] = useState(false);
  const [loaded, setLoaded] = useState<LoadedDeliveryAndReturn | undefined>();
  const setSubmitBlocked = use(RhfFormApiContext)?.setSubmitBlocked;
  const account = useAccountState();
  const homeAccountId = account?.details?.homeAccountId;

  const acceptQuotePreInfo = loaded?.step.acceptQuotePreInfo;
  const { streetAddress, postalAddress } = loaded ?? {};

  const renderNoDeliveryInfoMsg = () => (
    <p className='mb-0'>
      This quotation does not require the delivery or return of the
      instrument/artefact to the NMI.
      <br />
      Contact your NMI test officer for further details.
    </p>
  );

  // The fields are hidden when the step's own load failed; the shell must not
  // save or complete the step with values the user cannot see.
  const blocksSubmit = loadFailed && !isSummary;
  useEffect(() => {
    setSubmitBlocked?.(blocksSubmit);
    return () => {
      setSubmitBlocked?.(false);
    };
  }, [blocksSubmit, setSubmitBlocked]);

  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;

    const load = async () => {
      if (id === undefined) {
        setIsLoading(false);
        setLoadFailed(false);
        setLoaded(undefined);
        return;
      }

      setIsLoading(true);
      setLoadFailed(false);
      setLoaded(undefined);
      try {
        AppLogger.verbose('DeliveryAndReturn.getAcceptQuotePreInfo.', {
          homeAccountId,
        });
        const client = await createAuthenticatedClient(
          AcceptQuoteClient,
          accounts,
          instance,
        );
        const step = await client.getDeliveryAndReturn(id, signal);
        runIfRequestActive(signal, () => {
          setLoaded(toLoaded(step));
        });
      } catch (error) {
        // A superseded request (id changed or unmounted) is not a failure.
        if (signal.aborted) return;

        setLoadFailed(true);
        AppLogger.error('Failed to load AcceptQuotePreInfo', error as Error, {
          Id: id,
        });
      } finally {
        if (!signal.aborted) setIsLoading(false);
      }
    };

    void load();

    return () => {
      controller.abort();
    };
  }, [homeAccountId, accounts, id, instance]);

  return (
    <>
      <AcceptQuoteStepInfo isLoading={isLoading} showInfo={!isSummary}>
        <strong>Important information</strong>
        {acceptQuotePreInfo?.receiptAndDispatchNA ? (
          renderNoDeliveryInfoMsg()
        ) : (
          <>
            <p>
              Delays in shipping instruments/artefacts to NMI may impact our
              service time frames. Please allow extra time for shipping to us.
            </p>
            <p>
              Instruments/artefacts not clearly labelled with the Quotation ID
              may experience additional delays for calibration.
            </p>
            <p>
              <strong>Note:</strong> The client is responsible for all costs
              associated with delivery to NMI and all arrangements and costs
              associated with return.
            </p>
          </>
        )}
      </AcceptQuoteStepInfo>
      {loadFailed && (
        <AlertError className='mb-4'>
          We could not load your delivery and return details. Please refresh the
          page or try again later.
        </AlertError>
      )}
      {!loadFailed && !acceptQuotePreInfo?.receiptAndDispatchNA && (
        <>
          <Row className='mb-4'>
            <h2 className={isSummary ? 'h3 my-3' : ''}>
              Instrument/artefact delivery
            </h2>
            <h3 className={isSummary ? 'h4 my-3' : ''}>
              Please deliver the instrument/artefact to NMI with the following
              label attached
            </h3>
            <MailingLabel {...acceptQuotePreInfo} />
            <DeliveryInstructions
              deliveryInstructions={
                acceptQuotePreInfo?.nmiFacilityDeliveryInstructions
              }
            />
          </Row>
          {isSummary ? (
            <DeliveryAndReturnSummary
              values={props.summaryValues ?? {}}
              hidden={props.summaryHidden ?? {}}
              deliveryAndReturnStep={loaded?.step}
              streetAddress={streetAddress}
              postalAddress={postalAddress}
            />
          ) : (
            <DeliveryAndReturnFormFields
              streetAddress={streetAddress}
              postalAddress={postalAddress}
            />
          )}
        </>
      )}
      {acceptQuotePreInfo?.receiptAndDispatchNA && isSummary && (
        <Row className='mb-4'>
          <Col md={12}>
            <NoDeliveryInfoPanel variant='basic' />
          </Col>
        </Row>
      )}
    </>
  );
};

export default DeliveryAndReturn;
