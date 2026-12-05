import preview from '../../../../.storybook/preview';
import { expect } from 'storybook/test';
import { errorMessages } from './commonMessages';

const CommonMessagesHarness = () => (
  <dl>
    <dt>Conflict</dt>
    <dd>{errorMessages.conflict}</dd>
    <dt>Forbidden</dt>
    <dd>{errorMessages.forbidden}</dd>
    <dt>Unprocessable</dt>
    <dd>{errorMessages.unprocessable}</dd>
  </dl>
);

const meta = preview.meta({ component: CommonMessagesHarness });

export const ShowsSharedRouteErrors = meta.story({
  play: async ({ canvas }) => {
    await expect(canvas.getByText(/already saved this page/)).toBeVisible();
    await expect(canvas.getByText(/contact support/)).toBeVisible();
    await expect(canvas.getByText(/already submitted this form/)).toBeVisible();
  },
});
