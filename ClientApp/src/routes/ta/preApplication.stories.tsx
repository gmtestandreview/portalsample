import preview from '../../../../.storybook/preview';
import { within, expect } from 'storybook/test';
import { withPortalProviders } from '../../storybook/storybookHarness';
import PreApplication from './preApplication';

/**
 * `PreApplication` is the pattern/type-approval pre-application landing page. It frames
 * what an applicant needs before starting (documents, certification procedures) and
 * provides the entry point into the application wizard. It is mostly static content
 * behind the breadcrumb and page banner.
 */
const meta = preview.meta({
  title: 'Routes/TypeApproval/PreApplication',
  component: PreApplication,
  decorators: [withPortalProviders],
  parameters: {
    layout: 'fullscreen',
    portal: {
      authenticated: true,
      initialEntries: ['/ta/type-approval-create-pre'],
    },
  },
});

export const Default = meta.story({
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await expect(
      canvas.getByRole('heading', {
        level: 1,
        name: 'Pattern/type approval',
      }),
    ).toBeVisible();
    await expect(
      canvas.getByRole('heading', { name: /what you may need/i }),
    ).toBeVisible();
  },
});

export const StartApplicationNavigates = meta.story({
  parameters: {
    portal: {
      destinationRoutes: [
        {
          path: '/ta/type-approval-create',
          element: <h1>Application creation</h1>,
        },
      ],
    },
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(
      canvas.getByRole('button', { name: 'Start application' }),
    );
    await expect(
      await canvas.findByRole('heading', { name: 'Application creation' }),
    ).toBeVisible();
  },
});
