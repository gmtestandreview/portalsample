import { useParams } from 'react-router';
import { ApplicationType } from '../../../api/web-api-client';
import ApplicationSubmission from '../../common/ApplicationSubmission';

/** Loads an existing request and creates a copy for further editing. */
const CopyRequestForQuote = () => {
  const { id } = useParams();
  return (
    <ApplicationSubmission
      action={{
        type: 'copy',
        applicationType: ApplicationType.QuoteRequest,
        sourceId: id,
      }}
      redirectTo={(applicationId) =>
        `/request-for-quote/${applicationId}/organisation-and-contact`
      }
      lifecycle='wait-for-account'
    />
  );
};

export default CopyRequestForQuote;
