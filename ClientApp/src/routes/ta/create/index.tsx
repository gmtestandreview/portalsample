import { ApplicationType } from '../../../api/web-api-client';
import ApplicationSubmission from '../../common/ApplicationSubmission';

/** Starts a new pattern approval application and routes to its form. */
const CreateRequestForTypeApproval = () => (
  <ApplicationSubmission
    action={{
      type: 'create',
      applicationType: ApplicationType.PatternApproval,
    }}
    redirectTo={(applicationId) => `/ta/${applicationId}/organisation-details`}
    lifecycle='lock-on-cleanup'
  />
);

export default CreateRequestForTypeApproval;
