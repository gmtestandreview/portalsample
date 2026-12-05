import { expect, waitFor } from 'storybook/test';
import preview from '../../../../../.storybook/preview';
import ApplicationTimeline from './appTimeline';

const meta = preview.meta({ component: ApplicationTimeline });

export const RecentSectionCanCollapse = meta.story({
  play: async ({ canvas, userEvent }) => {
    const emptyState = await canvas.findByText(
      'No information is available for this section at this time.',
    );
    const toggle = canvas.getByRole('button', { name: 'Recent' });

    await expect(toggle).toHaveAttribute('aria-expanded', 'true');
    await expect(emptyState).toBeVisible();
    await userEvent.click(toggle);
    await expect(toggle).toHaveAttribute('aria-expanded', 'false');
    await waitFor(() => expect(emptyState).not.toBeVisible());
    await userEvent.click(toggle);
    await expect(toggle).toHaveAttribute('aria-expanded', 'true');
    await expect(emptyState).toBeVisible();
  },
});
