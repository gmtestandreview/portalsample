import type { DiscardProps } from '../../components/forms/types';
import type { ErrorType } from '../../components/forms/WizardForm/types';
import { HttpStatusCode } from '../../types';

export const discardToHome: DiscardProps = {
  cancelButtonTitle: 'Cancel',
  discardButtonTitle: 'Cancel',
  showCancelButton: true,
  locationOnDiscard: '/',
};

export const discardToSignOut: DiscardProps = {
  cancelButtonTitle: 'Cancel',
  discardButtonTitle: 'Cancel',
  showCancelButton: true,
  locationOnDiscard: '/sign-out',
};

export const redirectHomeOnPreconditionFailed = (
  errorCode: number,
  _errorType: ErrorType,
) =>
  errorCode === (HttpStatusCode.PreconditionFailed as number) ? '/' : undefined;
