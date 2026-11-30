import { useMsal } from '@azure/msal-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { AcceptQuoteClient } from '../../api/web-api-client';
import type { AcceptQuotePreInfoDto } from '../../api/web-api-client';
import type { PaymentDetailsProps } from './types';
import { silentRequestFor } from '../../authentication/silentRequest';
import AppLogger from '../../instrumentation/AppLogger';
import PaymentDetailsFormFields from './paymentDetailsFormFields';
import PaymentDetailsSummary from './summary/PaymentDetailsSummary';
import AcceptQuoteStepInfo from './AcceptQuoteStepInfo';

type PaymentDetailsLoadResult =
  | { kind: 'loaded'; preInfo: AcceptQuotePreInfoDto | undefined }
  | { kind: 'inactive' };

const PaymentDetails = (props: Readonly<PaymentDetailsProps>) => {
  const { isSummary, id } = props;
  const { accounts, instance } = useMsal();
  const [isLoading, setIsLoading] = useState(false);
  const [acceptQuotePreInfo, setAcceptQuotePreInfo] = useState<
    AcceptQuotePreInfoDto | undefined
  >();
  const requestGenerationRef = useRef(0);

  const getAcceptQuotePreInfo =
    useCallback(async (): Promise<PaymentDetailsLoadResult> => {
      try {
        AppLogger.verbose('PaymentDetails.getAcceptQuotePreInfo', { Id: id });
        const acceptQuoteClient = new AcceptQuoteClient();
        const tokenResult = await instance.acquireTokenSilent(
          silentRequestFor(accounts[0]),
        );
        acceptQuoteClient.setAuthToken(tokenResult.accessToken);

        if (id === undefined) return { kind: 'inactive' };

        const paymentDetails = await acceptQuoteClient.getPaymentDetails(id);
        return { kind: 'loaded', preInfo: paymentDetails.acceptQuotePreInfo };
      } catch (e) {
        AppLogger.error('Failed to load Payment details', e as Error, {
          Id: id,
        });
        return { kind: 'inactive' };
      }
    }, [accounts, id, instance]);

  useEffect(() => {
    const currentGeneration = ++requestGenerationRef.current;
    let isActive = true;

    const loadDataForDisplay = async () => {
      setIsLoading(true);
      const result = await getAcceptQuotePreInfo();
      if (!isActive || requestGenerationRef.current !== currentGeneration) {
        return;
      }
      // Reset on a failed or id-less load so the previous quote's terms
      // are never shown against a different quote.
      setAcceptQuotePreInfo(
        result.kind === 'loaded' ? result.preInfo : undefined,
      );
      setIsLoading(false);
    };
    void loadDataForDisplay();

    return () => {
      isActive = false;
    };
  }, [getAcceptQuotePreInfo]);

  return (
    <>
      <AcceptQuoteStepInfo
        isLoading={isLoading && !isSummary}
        showInfo={!isSummary}
      >
        <p className='mb-0'>
          <strong>Important information</strong>
        </p>
        <p>
          A payment reference number will be provided on the invoice with
          payment details.
        </p>
        {acceptQuotePreInfo?.paymentTerms !== 'Prepaid' && (
          <p>
            <strong>
              Invoices must be paid within 30 days of NMI invoice date.
            </strong>{' '}
            Clients not meeting this condition may have this option withdrawn on
            future occasions.
          </p>
        )}
        {acceptQuotePreInfo?.paymentTerms === 'Prepaid' && (
          <p>
            <strong>Prepayment required</strong> - An invoice will be forwarded
            following the receipt of this accepted quotation. Payment of the
            invoice is required and calibration may only commence once payment
            has been received.
          </p>
        )}
      </AcceptQuoteStepInfo>
      {isSummary ? (
        <PaymentDetailsSummary
          values={props.summaryValues ?? {}}
          hidden={props.summaryHidden ?? {}}
        />
      ) : (
        <PaymentDetailsFormFields
          quotationId={acceptQuotePreInfo?.quotationIdNum}
        />
      )}
    </>
  );
};

export default PaymentDetails;
