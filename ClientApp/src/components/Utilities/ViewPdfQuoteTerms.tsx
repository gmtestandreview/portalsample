import '../../styles/_media-print.scss';
import { useMsal } from '@azure/msal-react';
import ExternalLinkIcon from '../Icons/ExternalLinkIcon';
import InTextLink from '../InTextLink';
import {
  getQuoteOfferPageNumber,
  openPdfPageInNewTab,
} from '../../routes/common/helperFunctions';
import type { RequestForQuoteDetails } from '../../api/web-api-client';
import { silentRequestFor } from '../../authentication/silentRequest';
import AppLogger from '../../instrumentation/AppLogger';
import { trackGAEvent } from '../../analytics/GoogleAnalytics';
import { getQuotationPdfUrl } from './getQuotationPdfUrl';

export interface ViewPdfQuoteTermsProps {
  /** Text shown immediately before the terms PDF link. */
  prefixText: string;
  /** Text shown immediately after the terms PDF link. */
  suffixText: string;
  /** Quote request details used to locate the terms page in the PDF. */
  quotationData: RequestForQuoteDetails | undefined;
  /** Receives whether terms retrieval or opening failed. */
  setFileError(value: boolean): void;
  /** Receives the terms-loading state while the PDF is retrieved. */
  setIsLoading(value: boolean): void;
}

/**
 * show the Terms link and open pdf in a new tab
 * @param props MailingLabelProps
 * @returns jsx
 */
const ViewPdfQuoteTerms = (props: Readonly<ViewPdfQuoteTermsProps>) => {
  const { prefixText, suffixText, quotationData, setFileError, setIsLoading } =
    props;

  const { accounts, instance } = useMsal();

  const viewQuoteTermsPagePdf = async () => {
    if (!quotationData) return;
    try {
      AppLogger.verbose('viewQuoteTermsPagePdf.viewQuoteTermsPagePdf', {
        crmQuoteRequestId: quotationData.crmQuoteRequestId,
      });
      setIsLoading(true);
      const tokenResult = await instance.acquireTokenSilent(
        silentRequestFor(accounts[0]),
      );
      const fileUrl = await getQuotationPdfUrl(
        tokenResult.accessToken,
        quotationData,
      );
      if (fileUrl) {
        // If the quote is declined then the terms pdf will have 3 pages instead of 2
        const pageNumber = getQuoteOfferPageNumber(
          quotationData.quoteRequestStatus,
        );
        openPdfPageInNewTab(fileUrl, pageNumber);
      }
      setIsLoading(false);
    } catch (e) {
      setFileError(true);
      setIsLoading(false);
      AppLogger.error('Failed to download the Quotation Terms.', e as Error);
    }
  };

  return (
    <p>
      <strong>Note: </strong>
      {prefixText}
      <InTextLink
        onClick={(_e) => {
          void viewQuoteTermsPagePdf();
          trackGAEvent('Terms', 'download');
        }}
      >
        Terms
        <ExternalLinkIcon className='ms-2' />
        <span className='visually-hidden'> Opens in a new tab</span>
      </InTextLink>
      {suffixText}
    </p>
  );
};

export default ViewPdfQuoteTerms;
