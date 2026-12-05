import type { AccountInfo } from '@azure/msal-browser';
import type { AccountDetails } from '../../../ClientApp/src/authentication/accountContext';

export const accounts = [{ homeAccountId: 'account-1' }] as AccountInfo[];
export const emptyAccounts = [] as AccountInfo[];
export const accountDetails = {
  organisation: 'National Measurement Institute',
  trading: 'Trading',
  branch: 'Branch',
} as AccountDetails;
