import preview from '../../../../.storybook/preview';
import { expect } from 'storybook/test';
import { ErrorType } from '../../components/forms/WizardForm/types';
import { HttpStatusCode } from '../../types';
import {
  discardToHome,
  discardToSignOut,
  redirectHomeOnPreconditionFailed,
} from './accountContactWizardProps';

const meta = preview.meta({
  component: () => (
    <output>Account contact wizard properties are checked in play.</output>
  ),
});

export const CoversAccountContactWizardProps = meta.story({
  play: async () => {
    await expect(discardToHome).toMatchObject({
      cancelButtonTitle: 'Cancel',
      discardButtonTitle: 'Cancel',
      showCancelButton: true,
      locationOnDiscard: '/',
    });
    await expect(discardToSignOut.locationOnDiscard).toBe('/sign-out');
    await expect(
      redirectHomeOnPreconditionFailed(
        HttpStatusCode.PreconditionFailed,
        ErrorType.Load,
      ),
    ).toBe('/');
    await expect(
      redirectHomeOnPreconditionFailed(
        HttpStatusCode.InternalServerError,
        ErrorType.Load,
      ),
    ).toBeUndefined();
  },
});
