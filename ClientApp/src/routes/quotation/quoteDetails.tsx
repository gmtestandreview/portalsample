import { AlertInfo } from '../../components/Alert';
import { useMemo } from 'react';
import InTextLink from '../../components/InTextLink';
import type { RequestForQuoteDetails } from '../../api/web-api-client';
import { formatDateToString, formatCurrencyAmount } from '../../utils';
import ExternalLinkIcon from '../../components/Icons/ExternalLinkIcon';
import { QuoteStatus } from '../common/enums';
import { getMakeModelDetails, toQuoteStatus } from '../common/helperFunctions';
import { validPillStatuses } from '../common/quoteStatus';
import QuoteStatusPill from '../../components/Pill/QuoteStatusPill';
import MailingLabel from '../../components/Utilities/mailingLabel';
import type { MailingLabelProps } from '../../components/Utilities/mailingLabel';
import DeliveryInstructions from '../../components/Utilities/deliveryInstructions';
import NoDeliveryInfoPanel from '../common/NoDeliveryInfoPanel';
import RequestDetailRow from '../common/RequestDetailRow';
import { openInternalRouteInNewTab } from '../common/openWindow';
import {
  setNotification,
  showDashboardMessage,
} from '../dashboard/dashboardShared';

/** Displays the quotation details and related delivery information. */
const QuoteDetails = (
  props: Readonly<{
    /** Quote request and quotation values rendered on the page. */
    quotationData: RequestForQuoteDetails | undefined;
    /** Renders quote details without interactive form controls. */
    isSummary: boolean | undefined;
    /** Indicates a quote file operation failed and a dashboard notice is needed. */
    fileError: boolean | undefined;
  }>,
) => {
  const { quotationData, isSummary, fileError } = props;

  const showQuoteRequest = () => {
    if (quotationData?.quoteRequestIdNum) {
      openInternalRouteInNewTab(
        `/request-for-quote/${encodeURIComponent(quotationData.quoteRequestIdNum)}/view-summary`,
      );
    }
  };

  const quoteStatus = toQuoteStatus(quotationData?.quoteRequestStatus);
  const showStatusPill = useMemo(
    () => quoteStatus !== undefined && validPillStatuses.includes(quoteStatus),
    [quoteStatus],
  );

  const dashboardMessage = setNotification();
  const mailingLabelProps: MailingLabelProps = {
    quotationIdNum: quotationData?.quotationIdNum,
    nmiTestOfficerName: quotationData?.nmiTestOfficerName,
    nmiFacilityName: quotationData?.nmiFacilityName,
    nmiFacilityAddress: quotationData?.nmiFacilityAddress,
    showPrintOrCopy: false,
  };

  return (
    <>
      {!isSummary && (
        <>
          <div className='row mb-3'>
            <div className='col'>
              <h2>Quotation summary</h2>
            </div>
          </div>
          <div className='row mb-3'>
            {fileError && showDashboardMessage(dashboardMessage)}
            {quoteStatus === QuoteStatus.QuoteAvailable && (
              <div className='col'>
                <AlertInfo testId='info-summary' className='d-flex mb-4'>
                  <div className='d-flex justify-content-center justify-content-md-start mb-3 mb-md-0'>
                    <div className='bgCircle mb-3 me-3'>
                      <i className='icon-info' aria-hidden='true' />
                    </div>
                  </div>
                  <div>
                    <strong>Important information</strong>
                    <p>
                      The following information is based on the information you
                      have provided to us. Please view the detailed quote and
                      contact your NMI test officer if any of the details are
                      not correct before proceeding.
                    </p>
                  </div>
                </AlertInfo>
              </div>
            )}
          </div>
        </>
      )}
      <div className='row mb-3'>
        <div className='col col-6'>
          {/* Render field label + values
                        Use SummaryDisplay components instead (TBC)
                        */}
          <div className='-mb-4'>
            <div className='form-label mb-0'>Quotation ID</div>
            <p className='mb-0 text-break'>
              {/* TO DO - insert correct Quotation ID */}
              {!!quotationData?.quotationIdNum && quotationData.quotationIdNum}
            </p>
          </div>
        </div>
        <div className='col col-6 text-end'>
          <div className='-mb-4'>
            {showStatusPill && (
              <>
                <div className='col small'>
                  {/* <Badge
                                        pill
                                        bg={getPillColour(quotationData!.quoteRequestStatus)}
                                        text={getPillTextColour(quotationData!.quoteRequestStatus)}
                                    >
                                        {getPillText(quotationData!.quoteRequestStatus)}
                                    </Badge> */}
                  {quoteStatus !== undefined && (
                    <QuoteStatusPill status={quoteStatus} />
                  )}
                </div>
                <p className='mb-0 text-break'>
                  {!!quotationData?.outcomeDate &&
                    formatDateToString(new Date(quotationData.outcomeDate))}
                </p>
              </>
            )}
          </div>
        </div>
      </div>
      <div className='row mb-3'>
        <div className='col col-6'>
          {/* Render field label + values
                        Use SummaryDisplay components instead (TBC)
                        */}
          <div className='-mb-4'>
            <div className='form-label mb-0'>Quotation offer date</div>
            <p className='mb-0 text-break'>
              {!!quotationData?.quotationOfferDate &&
                formatDateToString(new Date(quotationData.quotationOfferDate))}
            </p>
          </div>
        </div>
        <div className='col col-6 text-end'>
          <div className='-mb-4'>
            <div className='form-label mb-0'>Quotation valid until</div>
            <p className='mb-0 text-break'>
              {!!quotationData?.quotationValidUntil &&
                formatDateToString(new Date(quotationData.quotationValidUntil))}
            </p>
          </div>
        </div>
      </div>
      <div className='row mb-3'>
        <div className='col col-lg-6'>
          <div className='-mb-4'>
            <div className='form-label mb-0'>
              Date instrument/artefact required at NMI
            </div>
            <p className='mb-0 text-break'>
              {!!quotationData?.dateInstrumentRequiredNMI &&
                formatDateToString(
                  new Date(quotationData.dateInstrumentRequiredNMI),
                )}
            </p>
          </div>
        </div>
        <div className='col col-lg-6 mt-3 mt-lg-0 text-lg-end'>
          <div className='-mb-4'>
            <div className='form-label mb-0'>
              Target date for Measurement Report
            </div>
            <p className='mb-0 text-break'>
              {!!quotationData?.targetDateMesurementReport &&
                formatDateToString(
                  new Date(quotationData.targetDateMesurementReport),
                )}
            </p>
          </div>
        </div>
      </div>
      <div className='row mb-3'>
        <div className='col col-md-12'>
          <h3 className='h5 mb-0'>Requested instrument/artefact details</h3>
          <p>
            These are the details you provided us when requesting the
            calibration
          </p>
          <div className='row mb-3'>
            <div className='col col-4 col-md-2'>
              <div className='text-nowrap mb-0'>Serial number:</div>
            </div>
            <div className='col col-8 col-md-10'>
              <p className='mb-0 text-break'>
                {!!quotationData?.serialNumber && quotationData.serialNumber}
              </p>
            </div>
            <div className='col col-4 col-md-2'>
              <div className='mb-0'>Manufacturer:</div>
            </div>
            <div className='col col-8 col-md-10'>
              <p className='mb-0 text-break'>
                {!!quotationData?.manufacturer && quotationData.manufacturer}
              </p>
            </div>
            <div className='col col-4 col-md-2'>
              <div className='mb-0'>Model:</div>
            </div>
            <div className='col col-8 col-md-10'>
              <p className='mb-0 text-break'>
                {!!quotationData?.model && quotationData.model}
              </p>
            </div>
            <div className='col col-4 col-md-2'>
              <div className='mb-0'>Description:</div>
            </div>
            <div className='col col-8 col-md-10'>
              <p className='text-break'>
                {!!quotationData?.description && quotationData.description}
              </p>
              <p className='mb-0'>
                <InTextLink
                  onClick={(_e) => {
                    showQuoteRequest();
                  }}
                >
                  View request
                  <ExternalLinkIcon className='ms-2' />
                  <span className='visually-hidden'> Opens in a new tab</span>
                </InTextLink>
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className='row mb-3'>
        <div className='col col-md-12'>
          <h3 className='h5 mb-0'>Quoted instrument/artefact details</h3>
          <p>
            The specific details of the instrument/artefact to be calibrated may
            have been updated by NMI in preparing this quotation. Please ensure
            these details are accurate, if any discrepancies are found, the NMI
            test officer listed below can be contacted for assistance.
          </p>
          <RequestDetailRow
            label='Instrument/artefact to be calibrated:'
            value={
              quotationData !== undefined && getMakeModelDetails(quotationData)
            }
          />
          <RequestDetailRow
            label='Services offered:'
            labelClassName='text-nowrap mb-0'
            value={
              !!quotationData?.servicesOffered && quotationData.servicesOffered
            }
          />
          <RequestDetailRow
            label='Measurement report offered:'
            value={
              quotationData?.measurementReportCertificateRequired &&
              quotationData.measurementReportCertificateRequired
            }
          />
          <RequestDetailRow
            label='Special conditions:'
            labelClassName='text-nowrap mb-0'
            value={
              !!quotationData?.specialConditions &&
              quotationData.specialConditions
            }
          />
        </div>
      </div>
      {quotationData && (
        <>
          {quotationData.receiptandDispatchNA ? (
            <div className='row'>
              <div className='col col-md-12'>
                <h3 className='h5 mb-0 py-2'>
                  Instrument/artefact delivery or return
                </h3>
                <NoDeliveryInfoPanel variant={isSummary ? 'basic' : 'info'} />
              </div>
            </div>
          ) : (
            <div className='row'>
              <h3 className='h5 mb-0 py-2'>
                On quotation acceptance, please deliver the instrument/artefact
                to NMI with the following label attached
              </h3>
              <MailingLabel {...mailingLabelProps} />
              <DeliveryInstructions
                deliveryInstructions={
                  quotationData.nmiFacilityDeliveryInstructions
                }
              />
            </div>
          )}
        </>
      )}
      {quotationData?.quoteRequestStatus !== undefined &&
        quoteStatus !== QuoteStatus.QuoteExpired && (
          <div className='row mb-3'>
            <div className='col col-md-12'>
              {/* Render field label + values
                    Use SummaryDisplay components instead (TBC)
                    */}
              <div className='-mb-4'>
                <h3 className='h5 mb-0'>
                  Fee payable to National Measurement Institute (NMI)
                </h3>
                <p className='mb-0 text-break'>
                  {'AUD '}
                  {!!quotationData.feePayableAmount &&
                    formatCurrencyAmount(quotationData.feePayableAmount)}
                  {' (inc. GST)'}
                </p>
              </div>
            </div>
            <div className='col col-md-6' />
          </div>
        )}
    </>
  );
};

export default QuoteDetails;
