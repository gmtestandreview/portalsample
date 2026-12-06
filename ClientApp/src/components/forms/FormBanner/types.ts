import type { DiscardProps } from '../types';

export interface FormBannerProps {
  /** Main heading displayed in the form banner. */
  title?: string;
  /** Reference text displayed alongside the form title. */
  refTitle?: string | null;
  /** Supporting text displayed beneath the title. */
  subTitle?: string | null;
  /** Shows the save-and-exit action when true. */
  showSaveAndExitButton?: boolean;
  /** Shows the action that returns the user to the dashboard when true. */
  showGoToDashboardButton?: boolean;
  /** Configuration for the discard or delete action shown in the banner. */
  discard?: DiscardProps;
}
