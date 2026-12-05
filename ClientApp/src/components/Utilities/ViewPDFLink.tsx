import '../../styles/_media-print.scss'; // Moved to app entry point for global styles
import { useMsal } from '@azure/msal-react';
import ExternalLinkIcon from '../Icons/ExternalLinkIcon';
import InTextLink from '../InTextLink';
import {
  getFileUrlFromBase64,
  getQuotationFileDetails,
  getQuoteOfferPageNumber,
  openPdfPageInNewTab,
} from '../../routes/common/helperFunctions';
import type { RequestForQuoteDetails } from '../../api/web-api-client';
import { tokenRequest } from '../../authentication/authConfig';
import AppLogger from '../../instrumentation/AppLogger';

export interface ViewPdfQuoteTermsProps {
  /** Text displayed before the Terms link. */
  prefixText: string;
  /** Text displayed after the Terms link. */
  suffixText: string;
  /** Quote data used to select and open the terms PDF. */
  quotationData: RequestForQuoteDetails | undefined;
  /** Updates the surrounding form's file-error state. */
  setFileError: (value: boolean) => void;
  /** Updates the surrounding form's loading state. */
  setIsLoading: (value: boolean) => void;
}

/** Opens the authenticated PDF page containing the quotation terms. */
const ViewPdfQuoteTerms = (props: ViewPdfQuoteTermsProps) => {
  const { prefixText, suffixText, quotationData, setFileError, setIsLoading } =
    props;

  const { accounts, instance } = useMsal();

  const viewQuoteTermsPagePdf = async () => {
    try {
      setIsLoading(true);
      AppLogger.verbose(
        'ViewPdfQuoteTerms.viewQuoteTermsPagePdf',
        quotationData,
      );
      if (!accounts[0]) {
        setFileError(true);
        setIsLoading(false);
        AppLogger.error('No account found.', new Error('No account found.'));
        return;
      }
      const tokenResult = await instance.acquireTokenSilent({
        ...tokenRequest,
        account: accounts[0],
      });
      if (!quotationData) {
        setFileError(true);
        setIsLoading(false);
        AppLogger.error(
          'Quotation data is undefined.',
          new Error('Quotation data is undefined.'),
        );
        return;
      }
      const fileResponse = await getQuotationFileDetails(
        tokenResult.accessToken,
        quotationData,
        true,
      );
      if (
        fileResponse?.fileData &&
        fileResponse.mimeType &&
        fileResponse.filename
      ) {
        const fileUrl = getFileUrlFromBase64(fileResponse.fileData);
        openPdfPageInNewTab(
          fileUrl,
          getQuoteOfferPageNumber(quotationData.quoteRequestStatus),
        );
      }
      setIsLoading(false);
    } catch (e) {
      setFileError(true);
      setIsLoading(false);
      AppLogger.error(
        'Failed to download the Offered Quotation Terms.',
        e as Error,
      );
    }
  };

  const handleTermsClick = () => {
    void viewQuoteTermsPagePdf();
  };

  return (
    <p>
      <strong>Note: </strong>
      {prefixText}
      <InTextLink onClick={handleTermsClick}>
        Terms
        <ExternalLinkIcon className='ms-2' />
        <span className='visually-hidden'> Opens in a new tab</span>
      </InTextLink>
      {suffixText}
    </p>
  );
};

export default ViewPdfQuoteTerms;
