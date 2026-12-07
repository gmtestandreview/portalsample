import { vi } from 'vitest';
import type { AccountDispatchContext } from '../../../ClientApp/src/authentication/accountContext';

export const MOCK_WIZARD_ACCOUNT_STATE = {
  isLoading: false,
  details: {
    homeAccountId: 'test-account-id',
    organisation: 'Test Org',
    trading: '',
    branch: '',
    abn: '12345678901',
    email: 'test@test.com',
    givenName: 'Test',
    familyName: 'User',
    userAcceptedTermsOfUse: true,
    accountCreationCompleted: true,
    accountContactCompleted: true,
    currentTermsVersion: '1',
    isDefaultOrganisation: true,
    showBranchSelector: false,
    organisationIsCompleted: true,
    defaultOrganisationId: 1,
    targetOrganisation: {
      targetOrganisationAbn: '',
      targetOrganisationName: '',
    },
  },
};

export const createMockWizardAccountDispatch = (): AccountDispatchContext => ({
  setAgree: vi.fn<AccountDispatchContext['setAgree']>(),
  setCompleted: vi.fn<AccountDispatchContext['setCompleted']>(),
  setContactCompleted: vi.fn<AccountDispatchContext['setContactCompleted']>(),
  setDefaultOrganisationId:
    vi.fn<AccountDispatchContext['setDefaultOrganisationId']>(),
  setTargetOrganisation:
    vi.fn<AccountDispatchContext['setTargetOrganisation']>(),
  setOrganisationAndBranch:
    vi.fn<AccountDispatchContext['setOrganisationAndBranch']>(),
  setUserProfile: vi.fn<AccountDispatchContext['setUserProfile']>(),
  setShowBranchSelector:
    vi.fn<AccountDispatchContext['setShowBranchSelector']>(),
  setShowRFQSelectModal:
    vi.fn<AccountDispatchContext['setShowRFQSelectModal']>(),
});
