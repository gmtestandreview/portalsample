import { AlertInfo } from '../../components/Alert';
import InTextLink from '../../components/InTextLink';
import type { RequestForQuoteDetails } from '../../api/web-api-client';
import ExternalLinkIcon from '../../components/Icons/ExternalLinkIcon';
import { formatDateToString } from '../../utils';
import RequestDetailRow from '../common/RequestDetailRow';
import { openInternalRouteInNewTab } from '../common/openWindow';
import {
  setNotification,
  showDashboardMessage,
} from '../dashboard/dashboardShared';

/** Displays the details and actions for a measurement report. */
const ReportDetails = (
  props: Readonly<{
    /** Report and request details displayed for the selected measurement report. */
    reportData: RequestForQuoteDetails | undefined;
    /** Indicates that a report-file operation failed and a dashboard notice is needed. */
    fileError: boolean | undefined;
  }>,
) => {
  const { reportData, fileError } = props;
  const showQuoteRequest = () => {
    if (reportData?.quoteRequestIdNum) {
      openInternalRouteInNewTab(
        `/request-for-quote/${encodeURIComponent(reportData.quoteRequestIdNum)}/view-summary`,
      );
    }
  };
  const dashMessage = () => {
    const dashboardMessage = setNotification();
    return showDashboardMessage(dashboardMessage);
  };

  return (
    <>
      <>
        <div className='row mb-3'>
          <div className='col'>
            <h2 className='h2 my-3'>Measurement report</h2>
          </div>
        </div>
        <div className='row mb-3'>
          {fileError && dashMessage()}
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
                  The following report is regarding the instrument/artefact that
                  was received by the National Measurement Institute for
                  examination.
                </p>
              </div>
            </AlertInfo>
          </div>
        </div>
      </>
      <div className='row mb-3'>
        <div className='col col-md-6'>
          <div className='form-label mb-0'>Report ID</div>
          <p className='mb-0 text-break'>
            {!!reportData?.report?.reportId && reportData.report.reportId}
          </p>
        </div>
      </div>
      <div className='row mb-3'>
        <div className='col col-6'>
          <div className='form-label mb-0'>Report date</div>
          <p className='mb-0 text-break'>
            {!!reportData?.report?.dateIssued &&
              formatDateToString(new Date(reportData.report.dateIssued))}
          </p>
        </div>
        <div className='col col-6 text-end'>
          {!!reportData?.report?.invoiceNumber && (
            <>
              <div className='form-label mb-0'>Invoice number</div>
              <p className='mb-0 text-break'>
                {reportData.report.invoiceNumber}
              </p>
            </>
          )}
        </div>
      </div>
      <div className='row mb-3'>
        <div className='col col-md-12 col-lg-6'>
          <h3 className='h5 mb-0'>Requested instrument/artefact details</h3>
          <p>
            These are the details you provided us when requesting the
            calibration
          </p>
          <div className='row mb-3'>
            <div className='col col-4 col-lg-3'>
              <div className='text-nowrap mb-0'>Serial:</div>
            </div>
            <div className='col col-8 col-lg-9'>
              <p className='mb-0 text-break'>
                {!!reportData?.serialNumber && reportData.serialNumber}
              </p>
            </div>
            <div className='col col-4 col-lg-3'>
              <div className='mb-0'>Manufacturer:</div>
            </div>
            <div className='col col-8 col-lg-9'>
              <p className='mb-0 text-break'>
                {!!reportData?.manufacturer && reportData.manufacturer}
              </p>
            </div>
            <div className='col col-4 col-lg-3'>
              <div className='mb-0'>Model:</div>
            </div>
            <div className='col col-8 col-lg-9'>
              <p className='mb-0 text-break'>
                {!!reportData?.model && reportData.model}
              </p>
            </div>
            <div className='col col-4 col-lg-3'></div>
            <div className='col col-8 col-lg-9'>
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
        <div className='col col-md-12 col-lg-6'></div>
      </div>
      <div className='row mb-3'>
        <div className='col col-md-12'>
          <h3 className='h5 mb-0'>Report instrument/artefact details</h3>
          <p>
            The instrument/artefact for this report may have been updated by NMI
            for the calibration service provided. Please ensure these details
            are accurate, if any discrepancies are found, the NMI test officer
            listed below can be contacted for assistance.
          </p>
          <RequestDetailRow
            label='Instrument/artefact examined:'
            value={
              !!reportData?.instrumentArtefactToBeCalibrated &&
              reportData.instrumentArtefactToBeCalibrated
            }
          />
          <RequestDetailRow
            label='Services offered:'
            labelClassName='text-nowrap mb-0'
            value={!!reportData?.servicesOffered && reportData.servicesOffered}
          />
          <RequestDetailRow
            label='Measurement report offered:'
            labelClassName='text-nowrap mb-0'
            value={
              reportData?.measurementReportCertificateRequired &&
              reportData.measurementReportCertificateRequired
            }
          />
          <RequestDetailRow
            label='Special conditions:'
            labelClassName='text-nowrap mb-0'
            rowClassName='mb-3'
            value={
              !!reportData?.specialConditions && reportData.specialConditions
            }
          />
        </div>
      </div>
      <div className='row mb-3'>
        <div className='col col-md-12'>
          <h3 className='h5 mb-0'>Instrument/artefact return</h3>
        </div>
        <div className='col col-md-12 col-lg-6'>
          <div className='row mb-3'>
            <div className='col col-5 col-lg-4'>
              <div className='text-nowrap mb-0'>Date dispatched:</div>
            </div>
            <div className='col col-7 col-lg-8'>
              <p className='mb-0 text-break'>
                {!!reportData?.report?.dateDispatched &&
                  formatDateToString(
                    new Date(reportData.report.dateDispatched),
                  )}
              </p>
            </div>
          </div>
          <div className='row mb-3'>
            <div className='col col-5 col-lg-4'>
              <div className='text-nowrap mb-0'>Return contact:</div>
            </div>
            <div className='col col-7 col-lg-8'>
              <p className='mb-0 text-break'>
                {!!reportData?.returnContactName &&
                  reportData.returnContactName}
              </p>
              {!!reportData?.returnContactEmail && (
                <p className='mb-0 text-break'>
                  <a href={`mailto:${reportData.returnContactEmail}`}>
                    {reportData.returnContactEmail}
                  </a>
                </p>
              )}
            </div>
          </div>
          <div className='row mb-3'>
            <div className='col col-5 col-lg-4'>
              <div className='text-nowrap mb-0'>Return organisation:</div>
            </div>
            <div className='col col-7 col-lg-8'>
              <p className='mb-0 text-break'>
                {!!reportData?.returnOrganisationName &&
                  reportData.returnOrganisationName}
              </p>
            </div>
          </div>
          <div className='row mb-3'>
            {(!!reportData?.returnAddressLine1 ||
              !!reportData?.returnAddressLine2 ||
              !!reportData?.returnAddressLine3) && (
              <>
                <div className='col col-5 col-lg-4'>
                  <div className='text-nowrap mb-0'>Return address:</div>
                </div>
                <div className='col col-7 col-lg-8'>
                  <p className='mb-0 text-break'>
                    {!!reportData.returnAddressLine1 && (
                      <>
                        {reportData.returnAddressLine1}
                        <br />
                      </>
                    )}
                    {!!reportData.returnAddressLine2 && (
                      <>
                        {reportData.returnAddressLine2}
                        <br />
                      </>
                    )}
                    {!!reportData.returnAddressLine3 && (
                      <>
                        {reportData.returnAddressLine3}
                        <br />
                      </>
                    )}
                    {!!reportData.returnAddressSuburb &&
                      `${reportData.returnAddressSuburb} `}
                    {!!reportData.returnAddressState &&
                      `${reportData.returnAddressState} `}
                    {!!reportData.returnAddressPostcode &&
                      reportData.returnAddressPostcode}
                  </p>
                </div>
              </>
            )}
            <div className='col col-5 col-lg-4'>
              <div className='text-nowrap mb-0'>Return method:</div>
            </div>
            <div className='col col-7 col-lg-8'>
              <p className='mb-0 text-break'>
                {!!reportData?.returnMethod && reportData.returnMethod}
              </p>
            </div>
          </div>
        </div>
        <div className='col col-md-12 col-lg-6'>
          {(!!reportData?.carrierName || !!reportData?.carrierShipRef) && (
            <div className='row mb-3'>
              <div className='col col-4 col-lg-3'>
                <div className='text-nowrap mb-0'>Carrier:</div>
              </div>
              <div className='col col-8 col-lg-9'>
                <p className='mb-0 text-break'>
                  {!!reportData.carrierName && reportData.carrierName}
                </p>
              </div>
              <div className='col col-12 col-md-12'>
                <div className='mb-0'>
                  Carrier account number / pre-paid shipment reference:
                </div>
              </div>
              <div className='col col-4 col-lg-3'></div>
              <div className='col col-8 col-lg-9'>
                <p className='mb-0 text-break'>
                  {!!reportData.carrierShipRef && reportData.carrierShipRef}
                </p>
              </div>
              <div className='col col-4 col-lg-3'>
                <div className='text-nowrap mb-0'>Carrier contact:</div>
              </div>
              <div className='col col-8 col-lg-9'>
                <p className='mb-0 text-break'>
                  {!!reportData.carrierContactName &&
                    reportData.carrierContactName}
                </p>
                {!!reportData.carrierContactPhone && (
                  <p className='mb-0 text-break'>
                    <a href={`tel:${reportData.carrierContactPhone}`}>
                      {reportData.carrierContactPhone}
                    </a>
                  </p>
                )}
              </div>
              {!!reportData.report?.consignmentNote && (
                <>
                  <div className='col col-4 col-lg-3'>
                    <div className='mb-0'>Consignment note:</div>
                  </div>
                  <div className='col col-8 col-lg-9'>
                    <p className='mb-0 text-break'>
                      {reportData.report.consignmentNote}
                    </p>
                  </div>
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default ReportDetails;
