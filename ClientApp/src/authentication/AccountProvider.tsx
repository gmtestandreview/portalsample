import { orIfEmpty } from '../utils/orIfEmpty';
import { InteractionStatus } from '@azure/msal-browser';
import type { AccountInfo } from '@azure/msal-browser';
import { useMsal } from '@azure/msal-react';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { UsersClient } from '../api/web-api-client';
import type { UserDto, UserProfileDto } from '../api/web-api-client';
import BlockUISpinner from '../components/BlockUISpinner';
import setTargetOrganisation, {
  getTargetOrganisation,
} from '../storage/targetOrganisation';
import { AccountStateCtx, AccountDispatchCtx } from './accountContext';
import type { AccountDetails } from './accountContext';
import { silentRequestFor } from './silentRequest';
import termsData from '../terms-config.json';
import AppLogger from '../instrumentation/AppLogger';
import { BranchSelectionModalMode } from '../components/modals/BranchSelectorModal/enums';

interface AccountProviderProps {
  /** Application content rendered within the account state provider. */
  children: ReactNode;
}

interface AccountTokenClaims {
  email?: string;
  family_name?: string;
  given_name?: string;
}

const toAccountDetails = (
  account: AccountInfo,
  user: UserDto,
): AccountDetails => {
  const currentTermsVersion = termsData.TermsVersion;
  const acceptedTermsAndCondition =
    user.acceptedTerms === true &&
    user.termsVersion?.toString() === currentTermsVersion;
  const accountCreationCompleted = user.organisation?.accountCompleted === true;
  const accountContactCompleted = user.contact?.isCompleted === true;
  const tokenClaims = account.idTokenClaims as AccountTokenClaims | undefined;
  const email = tokenClaims?.email;
  const familyName = tokenClaims?.family_name;
  const givenName = tokenClaims?.given_name;
  const businessContext = getTargetOrganisation();

  return {
    homeAccountId: account.homeAccountId,
    organisation: user.organisation?.name ?? '',
    trading: user.organisation?.businessOrTradingName ?? '',
    branch: user.organisation?.branchOrLocationName ?? '',
    abn: orIfEmpty(user.organisation?.abn, user.employerAbn ?? ''),
    ...(email === undefined ? {} : { email }),
    ...(familyName === undefined ? {} : { familyName }),
    ...(givenName === undefined ? {} : { givenName }),
    userAcceptedTermsOfUse: acceptedTermsAndCondition,
    accountCreationCompleted,
    accountContactCompleted,
    targetOrganisation: {
      targetOrganisationAbn: businessContext?.targetOrganisationAbn ?? '',
      targetOrganisationName: businessContext?.targetOrganisationName ?? '',
    },
    currentTermsVersion,
    defaultOrganisationId: user.defaultOrganisationId,
    organisationCRMGuid: user.organisation?.crmGuid,
    organisationIsCompleted: user.organisation?.isCompleted ?? false,
    isDefaultOrganisation: user.defaultOrganisationId != null,
    showBranchSelector: false,
    contactId: user.contactId,
    userProfile: user.userProfile ?? undefined,
  };
};

const AccountProvider = ({ children }: Readonly<AccountProviderProps>) => {
  const [accountDetails, setAccountDetails] = useState<AccountDetails | null>(
    null,
  );
  const [errored, setErrored] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const accountLoadAttemptedForRef = useRef<string | null>(null);
  const { inProgress, accounts, instance } = useMsal();

  // Clear the account while MSAL is logging out. Done during render (guarded so
  // it settles after one pass) instead of from an effect.
  if (inProgress === InteractionStatus.Logout && accountDetails !== null) {
    setAccountDetails(null);
  }

  const setAgree = useCallback(() => {
    setAccountDetails((prev) => {
      if (!prev) return prev;
      return { ...prev, userAcceptedTermsOfUse: true };
    });
  }, []);

  const setUserProfile = useCallback(
    async (profile: UserProfileDto | undefined): Promise<boolean> => {
      if (!accountDetails || profile === undefined) return false;
      setIsLoading(true);
      setAccountDetails((prev) =>
        prev
          ? { ...prev, userProfile: { ...prev.userProfile, ...profile } }
          : prev,
      );
      try {
        const client = new UsersClient();
        const tokenResult = await instance.acquireTokenSilent(
          silentRequestFor(accounts[0]),
        );
        client.setAuthToken(tokenResult.accessToken);
        await client.setUserProfile(
          profile.firstName,
          profile.lastName,
          profile.email,
          profile.services,
          profile.testingCalibrationDashboard?.filterStatusType,
          profile.testingCalibrationDashboard?.filterYearType,
          profile.testingCalibrationDashboard?.filterSortOrder,
          profile.testingCalibrationDashboard?.filtersChanged,
          profile.testingCalibrationDashboard?.filterCurrentPage,
          profile.testingCalibrationDashboard?.filterActiveTab,
          profile.testingCalibrationDashboard?.filterSearchText,
          profile.patternApprovalDashboard?.filterStatusType,
          profile.patternApprovalDashboard?.filterYearType,
          profile.patternApprovalDashboard?.filterSortOrder,
          profile.patternApprovalDashboard?.filtersChanged,
          profile.patternApprovalDashboard?.filterCurrentPage,
          profile.patternApprovalDashboard?.filterActiveTab,
          profile.patternApprovalDashboard?.filterSearchText,
        );
        return true;
      } catch (error) {
        AppLogger.error('Failed to save userprofile', error as Error);
        return false;
      } finally {
        setIsLoading(false);
      }
    },
    [accountDetails, accounts, instance],
  );

  const setShowBranchSelector = useCallback((show: boolean) => {
    setAccountDetails((prev) => {
      if (!prev) return prev;
      return {
        ...prev,
        showBranchSelector: show,
        branchSelectionModalMode: BranchSelectionModalMode.SelectAndEditOrg,
      };
    });
  }, []);

  const setShowRFQSelectModal = useCallback(
    (show: boolean, rfqId: string, callingPath: string) => {
      setAccountDetails((prev) => {
        if (!prev) return prev;
        return {
          ...prev,
          showBranchSelector: show,
          branchSelectionModalMode: BranchSelectionModalMode.RFQSelectOrg,
          rfqId,
          callingPath,
        };
      });
    },
    [],
  );

  const setOrganisation = useCallback((abn: string, name: string) => {
    setTargetOrganisation({
      targetOrganisationAbn: abn,
      targetOrganisationName: name,
    });
    setAccountDetails((prev) => {
      if (!prev) return prev;
      return {
        ...prev,
        targetOrganisation: {
          targetOrganisationAbn: abn,
          targetOrganisationName: name,
        },
      };
    });
  }, []);

  const setCompleted = useCallback(() => {
    setAccountDetails((prev) => {
      if (!prev) return prev;
      return { ...prev, accountCreationCompleted: true };
    });
  }, []);

  const setContactCompleted = useCallback(() => {
    setAccountDetails((prev) => {
      if (!prev) return prev;
      return { ...prev, accountContactCompleted: true };
    });
  }, []);

  const setDefaultOrganisationId = useCallback(
    (
      defaultOrganisationId: number | undefined,
      defaultOrganisationCRMId: string | undefined,
    ) => {
      setAccountDetails((prev) => {
        if (!prev) return prev;
        return {
          ...prev,
          defaultOrganisationId,
          organisationCRMGuid: defaultOrganisationCRMId,
        };
      });
    },
    [],
  );

  const setOrganisationAndBranch = useCallback(
    (
      organisationName: string,
      tradingName: string | null | undefined,
      branchName: string | null | undefined,
    ) => {
      setAccountDetails((prev) => {
        if (!prev) return prev;
        return {
          ...prev,
          organisation: organisationName,
          trading: tradingName ?? '',
          branch: branchName ?? '',
        };
      });
    },
    [],
  );

  useEffect(() => {
    const loadAccountDetails = async (account: AccountInfo) => {
      setIsLoading(true);
      try {
        const client = new UsersClient();
        const tokenResult = await instance.acquireTokenSilent(
          silentRequestFor(account),
        );
        client.setAuthToken(tokenResult.accessToken);
        AppLogger.verbose('AccountProvider.loadAccountDetails', {
          homeAccountId: account.homeAccountId,
        });
        const user = await client.signIn({});
        const businessContext = getTargetOrganisation();
        AppLogger.verbose('AccountProvider.BusinessContext', {
          homeAccountId: account.homeAccountId,
          businessContext,
        });
        if (Object.is(user, null)) {
          throw new Error('Account details response was null');
        }
        if (!businessContext) {
          const targetOrg = {
            targetOrganisationAbn: user.organisation?.abn ?? '',
            targetOrganisationName: user.organisation?.name ?? '',
          };
          setTargetOrganisation(targetOrg);
          AppLogger.verbose('AccountProvider.TargetOrg', {
            homeAccountId: account.homeAccountId,
            targetOrg,
          });
        }
        setAccountDetails(toAccountDetails(account, user));
      } catch (error) {
        setErrored(true);
        setAccountDetails(null);
        try {
          await instance.handleRedirectPromise();
        } catch (redirectError) {
          AppLogger.error(
            'Failed to handle auth redirect after account-load failure',
            redirectError as Error,
          );
        }
        try {
          await instance.logoutRedirect({
            account: instance.getActiveAccount(),
          });
        } catch (logoutError) {
          AppLogger.error(
            'Failed to redirect after account-load failure',
            logoutError as Error,
          );
        }
        AppLogger.error('Failed to load loadAccountDetails', error as Error);
      } finally {
        setIsLoading(false);
      }
    };
    const [firstAccount] = accounts;
    if (inProgress === InteractionStatus.Logout) {
      accountLoadAttemptedForRef.current = null;
    } else if (
      !errored &&
      inProgress === InteractionStatus.None &&
      firstAccount?.homeAccountId &&
      accountLoadAttemptedForRef.current !== firstAccount.homeAccountId &&
      accountDetails?.homeAccountId !== firstAccount.homeAccountId
    ) {
      accountLoadAttemptedForRef.current = firstAccount.homeAccountId;
      void loadAccountDetails(firstAccount);
    }
  }, [
    inProgress,
    accounts,
    accountDetails,
    accountDetails?.userProfile,
    errored,
    instance,
  ]);

  const stateValue = useMemo(
    () => ({
      isLoading,
      details: accountDetails,
    }),
    [isLoading, accountDetails],
  );

  const dispatchValue = useMemo(
    () => ({
      setAgree,
      setCompleted,
      setContactCompleted,
      setDefaultOrganisationId,
      setTargetOrganisation: setOrganisation,
      setOrganisationAndBranch,
      setShowBranchSelector,
      setShowRFQSelectModal,
      setUserProfile,
    }),
    [
      setAgree,
      setCompleted,
      setContactCompleted,
      setDefaultOrganisationId,
      setOrganisation,
      setOrganisationAndBranch,
      setShowBranchSelector,
      setShowRFQSelectModal,
      setUserProfile,
    ],
  );

  return (
    <AccountStateCtx.Provider value={stateValue}>
      <AccountDispatchCtx.Provider value={dispatchValue}>
        {isLoading && !errored && (
          <BlockUISpinner>
            <p>Loading...</p>
          </BlockUISpinner>
        )}
        {errored && (
          <BlockUISpinner>
            <p>
              Unable to load account details. Redirecting to sign-in&hellip;
            </p>
          </BlockUISpinner>
        )}
        {!errored && children}
      </AccountDispatchCtx.Provider>
    </AccountStateCtx.Provider>
  );
};

export default AccountProvider;
