import type { AccountDetails } from '../../authentication/accountContext';
import { formatBannerTitle } from './helperFunctions';

export const wizardStepBannerProps = (
  id: string,
  accountDetails: AccountDetails,
  bannerTitle: string,
) => ({
  bannerTitle,
  bannerRefTitle: `Ref ID: ${id}`,
  bannerSubTitle: formatBannerTitle(accountDetails),
});
