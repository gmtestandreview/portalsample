import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';
import { ErrorType } from '../../components/forms/WizardForm/types';
import { NotificationSeverity } from '../../storage/types';
import { HttpStatusCode } from '../../types';
import { acceptQuoteRedirectionOnError } from './redirection';

const assertRedirectionPaths = async () => {
  const notificationKey = 'dashboardNotification';
  const previousNotification =
    globalThis.sessionStorage.getItem(notificationKey);
  try {
    const redirect = acceptQuoteRedirectionOnError('quote-123');
    await expect(
      redirect(HttpStatusCode.PreconditionFailed, ErrorType.Load),
    ).toBe('/accept-quote/quote-123/view-summary');
    await expect(
      redirect(HttpStatusCode.PreconditionFailed, ErrorType.Update),
    ).toBeUndefined();
    await expect(
      redirect(HttpStatusCode.NotFound, ErrorType.Load),
    ).toBeUndefined();
    await expect(
      redirect(HttpStatusCode.Conflict, ErrorType.Update),
    ).toBeUndefined();
    await expect(redirect(HttpStatusCode.NotFound, ErrorType.Update)).toBe('/');
    await expect(
      JSON.parse(globalThis.sessionStorage.getItem(notificationKey) ?? 'null'),
    ).toEqual({
      message:
        'Another person has deleted this request. Your changes have not been saved.',
      severity: NotificationSeverity.Error,
    });
  } finally {
    if (previousNotification === null) {
      globalThis.sessionStorage.removeItem(notificationKey);
    } else {
      globalThis.sessionStorage.setItem(notificationKey, previousNotification);
    }
  }
};

const meta = {
  component: () => <output>Accept quote redirects are checked in play.</output>,
  title: 'Routes/Accept Quote/Redirection',
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const CoversRedirectionPaths: Story = {
  play: assertRedirectionPaths,
};
