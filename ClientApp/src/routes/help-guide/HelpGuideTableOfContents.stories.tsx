import preview from '../../../../.storybook/preview';
import { expect, waitFor } from 'storybook/test';
import HelpGuideTableOfContents from './HelpGuideTableOfContents';

const meta = preview.meta({ component: HelpGuideTableOfContents });

export const NavigationLinks = meta.story({
  args: {
    items: [
      { to: '#portal-benefits', label: 'Portal benefits' },
      { to: '#more-help', label: 'More help' },
    ],
  },
  render: (args) => (
    <>
      <HelpGuideTableOfContents {...args} />
      <h2 id='portal-benefits' tabIndex={-1}>
        Portal benefits section
      </h2>
      <h2 id='more-help' tabIndex={-1}>
        More help section
      </h2>
    </>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(
      canvas.getByRole('link', { name: 'Portal benefits' }),
    );
    await waitFor(() =>
      expect(
        canvas.getByRole('heading', { name: 'Portal benefits section' }),
      ).toHaveFocus(),
    );
  },
});
