import { useMsal } from '@azure/msal-react';
import { useEffect, useRef, useState } from 'react';
import { Navigate } from 'react-router';
import { ApplicationClient } from '../../api/web-api-client';
import type { ApplicationType } from '../../api/web-api-client';
import { silentRequestFor } from '../../authentication/silentRequest';
import BlockUISpinner from '../../components/BlockUISpinner';
import AppLogger from '../../instrumentation/AppLogger';

type ApplicationAction =
  | { type: 'create'; applicationType: ApplicationType }
  | {
      type: 'copy';
      applicationType: ApplicationType;
      sourceId: string | undefined;
    };

type ApplicationSubmissionProps = Readonly<{
  action: ApplicationAction;
  redirectTo: (applicationId: string) => string;
  lifecycle: 'wait-for-account' | 'lock-on-cleanup';
}>;

/** Creates or copies an application, then sends the user to its form. */
const ApplicationSubmission = ({
  action,
  redirectTo,
  lifecycle,
}: ApplicationSubmissionProps) => {
  const { accounts, instance } = useMsal();
  const isSavingRef = useRef(false);
  const [applicationId, setApplicationId] = useState<string>();
  const actionType = action.type;
  const applicationType = action.applicationType;
  const sourceId = action.type === 'copy' ? action.sourceId : undefined;

  useEffect(() => {
    const submitApplication = async () => {
      if (lifecycle === 'wait-for-account') {
        isSavingRef.current = true;
      }

      try {
        const client = new ApplicationClient();
        const tokenResult = await instance.acquireTokenSilent(
          silentRequestFor(accounts[0]),
        );
        client.setAuthToken(tokenResult.accessToken);
        if (actionType === 'copy') {
          if (sourceId === undefined) {
            return;
          }
          const application = await client.copyApplication(sourceId, {
            applicationType,
          });
          setApplicationId(application.referenceId);
        } else {
          const application = await client.createApplication({
            applicationType,
          });
          setApplicationId(application.referenceId);
        }
      } catch (error) {
        if (lifecycle === 'wait-for-account') {
          isSavingRef.current = false;
        }
        AppLogger.error(
          actionType === 'copy'
            ? 'Failed to copy application'
            : 'Failed to create application',
          error as Error,
        );
      }
    };

    const canStart =
      !isSavingRef.current &&
      (lifecycle === 'lock-on-cleanup' || accounts.length > 0) &&
      (actionType === 'create' || sourceId !== undefined);

    if (canStart) {
      void submitApplication();
    }

    if (lifecycle === 'lock-on-cleanup') {
      return () => {
        isSavingRef.current = true;
      };
    }

    return undefined;
  }, [
    accounts,
    actionType,
    applicationId,
    applicationType,
    instance,
    lifecycle,
    sourceId,
  ]);

  return applicationId ? (
    <Navigate to={redirectTo(applicationId)} />
  ) : (
    <BlockUISpinner>
      <p>Loading...</p>
    </BlockUISpinner>
  );
};

export default ApplicationSubmission;
