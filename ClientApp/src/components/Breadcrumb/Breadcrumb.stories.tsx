import preview from '../../../../.storybook/preview';
import { Component } from 'react';
import type { ReactNode } from 'react';
import { expect } from 'storybook/test';
import CustomBreadcrumb from './index';

class RenderErrorBoundary extends Component<
  { children: ReactNode },
  { message: string | null }
> {
  override state = { message: null as string | null };

  static getDerivedStateFromError(error: unknown) {
    return {
      message: error instanceof Error ? error.message : 'Unknown error',
    };
  }

  override render() {
    return this.state.message ? (
      <p role='alert'>{this.state.message}</p>
    ) : (
      this.props.children
    );
  }
}

/**
 * CustomBreadcrumb Component Storybook Configuration
 *
 * This file defines the Storybook stories for the CustomBreadcrumb component, which provides a breadcrumb navigation UI element.
 * The stories demonstrate different levels of breadcrumb navigation, allowing developers to visualize its behavior in various contexts.
 *
 * @module Breadcrumb.stories
 * @prop {Meta} meta - Storybook metadata for the CustomBreadcrumb component.
 * @prop {StoryObj} ThreeLevels - Story demonstrating a three-level breadcrumb navigation.
 * @prop {StoryObj} TwoLevels - Story demonstrating a two-level breadcrumb navigation.
 *
 */

const meta = preview.meta({
  component: CustomBreadcrumb,
});

export const ThreeLevels = meta.story({
  args: {
    breadcrumbs: [
      { to: '/', text: 'Home' },
      { to: '/dashboard', text: 'Dashboard' },
      { text: 'Request for quote' },
    ],
  },
  play: async ({ canvas }) => {
    const navigation = await canvas.findByRole('navigation', {
      name: /breadcrumb/i,
    });
    const lastBreadcrumb = await canvas.findByText(/request for quote/i);

    await expect(navigation).toBeInTheDocument();
    await expect(lastBreadcrumb).toHaveAttribute('aria-current', 'page');
  },
});

export const TwoLevels = meta.story({
  args: {
    breadcrumbs: [{ to: '/', text: 'Home' }, { text: 'Help guide' }],
  },
  play: async ({ canvas }) => {
    const navigation = await canvas.findByRole('navigation', {
      name: /breadcrumb/i,
    });
    const homeLink = await canvas.findByRole('link', { name: 'Home' });
    const lastBreadcrumb = await canvas.findByText(/help guide/i);

    await expect(navigation).toBeInTheDocument();
    await expect(homeLink).toHaveAttribute('href', '/');
    await expect(lastBreadcrumb).toHaveAttribute('aria-current', 'page');
  },
});

export const Empty = meta.story({
  args: { breadcrumbs: [] },
  play: async ({ canvas }) => {
    await expect(canvas.queryByRole('navigation')).not.toBeInTheDocument();
  },
});

export const PreviousPageRequiresDestination = meta.story({
  args: {
    breadcrumbs: [{ text: 'Home' }, { text: 'Current page' }],
  },
  render: (args) => (
    <RenderErrorBoundary>
      <CustomBreadcrumb {...args} />
    </RenderErrorBoundary>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('alert')).toHaveTextContent(
      'must include "to" because it is not the current page',
    );
  },
});
