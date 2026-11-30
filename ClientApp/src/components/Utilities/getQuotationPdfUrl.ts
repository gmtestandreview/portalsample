import type { RequestForQuoteDetails } from '../../api/web-api-client';
import {
  getFileUrlFromBase64,
  getQuotationFileDetails,
} from '../../routes/common/helperFunctions';

export const getQuotationPdfUrl = async (
  accessToken: string,
  quotationData: RequestForQuoteDetails,
): Promise<string | undefined> => {
  const fileResponse = await getQuotationFileDetails(
    accessToken,
    quotationData,
    true,
  );

  if (
    !fileResponse?.fileData ||
    !fileResponse.mimeType ||
    !fileResponse.filename
  ) {
    return undefined;
  }

  return getFileUrlFromBase64(fileResponse.fileData);
};
