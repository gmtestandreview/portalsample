import { isValidElement } from 'react';
import type { ReactNode } from 'react';
import FormBanner from '../FormBanner';
import type { DiscardProps } from '../types';
import { omitUndefined } from '../../../utils/omitUndefined';

export interface FormBannerSlotProps {
  /** A caller-supplied banner replaces the standard one. */
  banner?: ReactNode;
  /** Controls whether the standard banner is rendered. */
  showBanner?: boolean | undefined;
  /** Main heading displayed in the standard banner. */
  title?: string | undefined;
  /** Reference text displayed alongside the form title. */
  refTitle?: string | undefined;
  /** Supporting text displayed beneath the title. */
  subTitle?: string | undefined;
  /** Shows the action that returns the user to the dashboard when true. */
  showGoToDashboardButton?: boolean | undefined;
  /** Configuration for the discard or delete action shown in the banner. */
  discard?: DiscardProps | undefined;
  /** Shows Save and exit in the banner. Defaults to true. */
  canSaveDraft?: boolean | undefined;
}

/**
 * The banner of a form. It holds no form-library state: Save and exit adapts
 * to the surrounding form itself.
 */
const FormBannerSlot = ({
  banner,
  showBanner,
  title,
  refTitle,
  subTitle,
  showGoToDashboardButton,
  discard,
  canSaveDraft,
}: Readonly<FormBannerSlotProps>) => {
  if (isValidElement(banner)) {
    return banner;
  }

  if (!showBanner) {
    return null;
  }

  return (
    <FormBanner
      {...omitUndefined({
        title,
        refTitle,
        subTitle,
        showGoToDashboardButton,
        discard,
      })}
      showSaveAndExitButton={canSaveDraft ?? true}
    />
  );
};

export default FormBannerSlot;
