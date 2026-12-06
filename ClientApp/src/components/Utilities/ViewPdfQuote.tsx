import { useEffect, useState } from 'react';
import { useMsal } from '@azure/msal-react';
import {
  getFileSize,
  getQuotationFileDetails,
  openInNewTab,
} from '../../routes/common/helperFunctions';
import type { RequestForQuoteDetails } from '../../api/web-api-client';
import { silentRequestFor } from '../../authentication/silentRequest';
import ViewPdfButton from './ViewPdfButton';
import AppLogger from '../../instrumentation/AppLogger';
import { getQuotationPdfUrl } from './getQuotationPdfUrl';

export interface ViewPdfQuoteProps {
  /** Label displayed on the quote PDF link. */
  text: string;
  /** Quote request details that identify the offered quote PDF. */
  quotationData: RequestForQuoteDetails | undefined;
  /** Receives whether quote retrieval or opening failed. */
  setFileError(value: boolean): void;
  /** Receives the quote-loading state while the PDF is retrieved. */
  setIsLoading(value: boolean): void;
}

/**
 * Show the quote button and open in a new tab to view the pdf
 * @param props ViewPdfQuoteProps
 * @returns jsx
 */
const ViewPdfQuote = (props: Readonly<ViewPdfQuoteProps>) => {
  const { text, quotationData, setFileError, setIsLoading } = props;
  const { accounts, instance } = useMsal();
  const [fileSize, setFileSize] = useState<string>();
  const [pdfSizeLoaded, setPdfSizeLoaded] = useState(false);

  const viewOfferedQuotePdf = async () => {
    if (!quotationData) return;
    try {
      setIsLoading(true);
      setFileError(false);
      AppLogger.verbose('ViewPdfQuote.viewOfferedQuotePdf', {
        crmQuoteRequestId: quotationData.crmQuoteRequestId,
      });
      const tokenResult = await instance.acquireTokenSilent(
        silentRequestFor(accounts[0]),
      );
      const fileUrl = await getQuotationPdfUrl(
        tokenResult.accessToken,
        quotationData,
      );
      if (fileUrl) {
        openInNewTab(fileUrl);
      }
      setFileError(false);
      setIsLoading(false);
    } catch (e) {
      setFileError(true);
      setIsLoading(false);
      AppLogger.error('Failed to download the Offered Quotation.', e as Error);
    }
  };

  useEffect(() => {
    const getPdfFileSize = async () => {
      if (!quotationData) return;
      try {
        AppLogger.verbose('ViewPdfQuote.getPdfFileSize', {
          crmQuoteRequestId: quotationData.crmQuoteRequestId,
        });
        setPdfSizeLoaded(false);
        const tokenResult = await instance.acquireTokenSilent(
          silentRequestFor(accounts[0]),
        );
        const fileResponse = await getQuotationFileDetails(
          tokenResult.accessToken,
          quotationData,
          false,
        );
        if (fileResponse?.fileSizeBytes) {
          const spnFileSize = getFileSize(fileResponse.fileSizeBytes);
          setFileSize(spnFileSize);
        }
        setPdfSizeLoaded(true);
        setFileError(false);
      } catch (e) {
        setPdfSizeLoaded(true);
        setFileError(true);
        AppLogger.error(
          'Failed to retrieve the Offered Quotation file size.',
          e as Error,
        );
      }
    };

    void getPdfFileSize();
  }, [accounts, instance, quotationData, setFileError]);

  return (
    <ViewPdfButton
      text={text}
      fileSize={fileSize}
      isLoaded={pdfSizeLoaded}
      getPdf={() => {
        void viewOfferedQuotePdf();
      }}
      gaLabel='Quote'
    />
  );
};

export default ViewPdfQuote;
