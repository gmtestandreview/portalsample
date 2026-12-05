import preview from '../../../../.storybook/preview';
import { expect } from 'storybook/test';
import ReportDetails from './reportDetails';

const meta = preview.meta({
  component: ReportDetails,
  parameters: { layout: 'padded' },
});

export const MissingQuoteReference = meta.story({
  args: { reportData: undefined, fileError: false },
  play: async ({ canvas, userEvent }) => {
    const viewRequestLink = canvas.getByText('View request');
    await expect(viewRequestLink).toBeVisible();
    await userEvent.click(viewRequestLink);
    await expect(
      canvas.getByRole('heading', { name: 'Measurement report' }),
    ).toBeVisible();
  },
});
