import preview from '../../../../.storybook/preview';
import { expect } from 'storybook/test';
import { DashboardPageLayout, DashboardQuickLinks } from './dashboard.sections';

const meta = preview.meta({
  component: DashboardQuickLinks,
  parameters: { layout: 'fullscreen' },
});

export const DefaultAndModalStates = meta.story({
  render: () => (
    <>
      <DashboardQuickLinks />
      <DashboardQuickLinks
        serviceTitle='Calibration services'
        servicePath='/calibration'
        feedbackTitle='Send feedback'
      />
      <DashboardPageLayout
        isModalOpen={false}
        dashboardMessage={null}
        dashboardInfoMessage={null}
        organisationSummary={<p>Default organisation summary</p>}
      >
        <p>Dashboard content</p>
      </DashboardPageLayout>
      <DashboardPageLayout
        isModalOpen={true}
        dashboardMessage={null}
        dashboardInfoMessage={null}
        organisationSummary={<p>Modal organisation summary</p>}
      >
        <p>Modal content</p>
      </DashboardPageLayout>
    </>
  ),
  play: async ({ canvas }) => {
    await expect(
      canvas.getAllByRole('heading', { name: 'Quick links' }),
    ).toHaveLength(2);
    await expect(
      canvas.getByRole('link', { name: /services we offer/i }),
    ).toBeVisible();
    await expect(
      canvas.getByRole('link', { name: /calibration services/i }),
    ).toBeVisible();
    await expect(canvas.getByText('Dashboard content')).toBeVisible();
    await expect(canvas.getByText('Modal content')).toBeVisible();
  },
});
