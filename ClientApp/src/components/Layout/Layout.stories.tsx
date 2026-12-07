import preview from '../../../../.storybook/preview';
import { expect, screen, waitFor } from 'storybook/test';
import Layout from './index';
import { withPortalProviders } from '../../storybook/storybookHarness';

const meta = preview.meta({
  title: 'Components/Layout',
  component: Layout,
  decorators: [withPortalProviders],
  parameters: {
    layout: 'fullscreen',
  },
});

export const PortalShell = meta.story({
  args: {
    children: null,
  },
  render: () => (
    <Layout>
      <div className='portal-story-content'>
        <h1 className='portal-story-heading'>Example content</h1>
        <p className='portal-story-paragraph'>
          This story exercises the full page chrome that route stories inherit:
          skip links, header, footer, analytics wrapper and accessibility
          helpers.
        </p>
      </div>
    </Layout>
  ),
  play: async () => {
    await waitFor(() =>
      expect(screen.getByRole('status')).toHaveTextContent('Navigated to'),
    );
  },
});
