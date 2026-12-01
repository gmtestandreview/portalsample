import { ApplicationType } from '../../../api/web-api-client';
import ApplicationSubmission from '../../common/ApplicationSubmission';

/** Starts a new quote request and routes to its request form. */
const CreateRequestForQuote = () => (
  <ApplicationSubmission
    action={{ type: 'create', applicationType: ApplicationType.QuoteRequest }}
    redirectTo={(applicationId) =>
      `/request-for-quote/${applicationId}/organisation-and-contact`
    }
    lifecycle='wait-for-account'
  />
);

export default CreateRequestForQuote;
