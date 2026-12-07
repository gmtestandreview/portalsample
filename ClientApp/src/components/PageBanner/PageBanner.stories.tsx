import preview from '../../../../.storybook/preview';
import { expect } from 'storybook/test';
import PageBanner from './index';

const breadcrumbs = [{ to: '/', text: 'Home' }, { text: 'Help guide' }];

const meta = preview.meta({
  component: PageBanner,
  args: { title: 'Help guide', breadcrumbs },
});

export const WithIntroduction = meta.story({
  args: {
    children:
      'These resources are designed to save you time with solutions to common issues.',
  },
  play: async ({ canvas }) => {
    const title = canvas.getByRole('heading', { level: 1 });

    await expect(title).toHaveAttribute('id', 'page-title');
    await expect(title).toHaveClass('page-banner-title-intro');
    await expect(canvas.getByText(/save you time/u)).toBeVisible();
  },
});

export const TitleOnly = meta.story({
  args: { title: 'Services we offer' },
  play: async ({ canvas }) => {
    const title = canvas.getByRole('heading', { level: 1 });

    await expect(title).toHaveClass('page-banner-title-only');
    await expect(title).not.toHaveClass('page-banner-title-intro');
  },
});

export const Compact = meta.story({
  args: {
    title: 'Quotation',
    children: <strong>Testing and calibration service</strong>,
    compact: true,
  },
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole('heading', { level: 1 }).closest('.page-banner-content'),
    ).toHaveClass('gs-wrapper-sm');
  },
});

export const BreadcrumbHidden = meta.story({
  args: { title: 'Services we offer', hideBreadcrumb: true },
  play: async ({ canvas }) => {
    await expect(
      canvas.queryByRole('navigation', { name: 'Breadcrumb' }),
    ).not.toBeInTheDocument();
    await expect(
      canvas.getByRole('heading', { level: 1, name: 'Services we offer' }),
    ).toBeVisible();
  },
});
