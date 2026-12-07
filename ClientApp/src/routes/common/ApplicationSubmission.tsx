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

type StartableApplicationAction =
  | { type: 'create'; applicationType: ApplicationType }
  | { type: 'copy'; applicationType: ApplicationType; sourceId: string };

type ApplicationSubmissionProps = Readonly<{
  /** Creates a new application or copies an existing application. */
  action: ApplicationAction;
  /** Builds a destination URL from the identifier returned by the API. */
  redirectTo: (applicationId: string) => string;
  /** Selects whether submission waits for an account or locks on cleanup. */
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
    let startableAction: StartableApplicationAction | undefined;
    if (actionType === 'copy') {
      if (sourceId !== undefined) {
        startableAction = { type: 'copy', applicationType, sourceId };
      }
    } else {
      startableAction = { type: 'create', applicationType };
    }

    const submitApplication = async (
      submissionAction: StartableApplicationAction,
    ) => {
      if (lifecycle === 'wait-for-account') {
        isSavingRef.current = true;
      }

      try {
        const client = new ApplicationClient();
        const tokenResult = await instance.acquireTokenSilent(
          silentRequestFor(accounts[0]),
        );
        client.setAuthToken(tokenResult.accessToken);
        if (submissionAction.type === 'copy') {
          const application = await client.copyApplication(
            submissionAction.sourceId,
            { applicationType: submissionAction.applicationType },
          );
          setApplicationId(application.referenceId);
        } else {
          const application = await client.createApplication({
            applicationType: submissionAction.applicationType,
          });
          setApplicationId(application.referenceId);
        }
      } catch (error) {
        if (lifecycle === 'wait-for-account') {
          isSavingRef.current = false;
        }
        AppLogger.error(
          submissionAction.type === 'copy'
            ? 'Failed to copy application'
            : 'Failed to create application',
          error as Error,
        );
      }
    };

    const canStart =
      !isSavingRef.current &&
      (lifecycle === 'lock-on-cleanup' || accounts.length > 0);

    if (canStart && startableAction !== undefined) {
      void submitApplication(startableAction);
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
