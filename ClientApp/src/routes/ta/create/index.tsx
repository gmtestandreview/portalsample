import { useMsal } from '@azure/msal-react';
import { useEffect, useRef, useState } from 'react';
import { Navigate } from 'react-router';
import {
  ApplicationClient,
  ApplicationType,
} from '../../../api/web-api-client';
import { silentRequestFor } from '../../../authentication/silentRequest';
import BlockUISpinner from '../../../components/BlockUISpinner';
import AppLogger from '../../../instrumentation/AppLogger';

/** Starts a new pattern approval application and routes to its form. */
const CreateRequestForTypeApproval = () => {
  const { accounts, instance } = useMsal();
  const isSavingRef = useRef(false);
  const [applicationId, setApplicationId] = useState<string>();

  useEffect(() => {
    const createApplication = async () => {
      try {
        // No applicationId check: isSavingRef below already limits this to one run,
        // and on that run the id has not been set yet, so the guard could not fail.
        const client = new ApplicationClient();
        const tokenResult = await instance.acquireTokenSilent(
          silentRequestFor(accounts[0]),
        );
        client.setAuthToken(tokenResult.accessToken);
        const application = await client.createApplication({
          applicationType: ApplicationType.PatternApproval,
        });
        setApplicationId(application.referenceId);
      } catch (e) {
        AppLogger.error('Failed to create application', e as Error);
      }
    };
    if (!isSavingRef.current) {
      void createApplication();
    }
    return () => {
      isSavingRef.current = true;
    };
  }, [accounts, applicationId, instance, isSavingRef]);

  return applicationId ? (
    <Navigate to={`/ta/${applicationId}/organisation-details`} />
  ) : (
    <BlockUISpinner>
      <p>Loading...</p>
    </BlockUISpinner>
  );
};

export default CreateRequestForTypeApproval;
