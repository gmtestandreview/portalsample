import preview from '../../../../.storybook/preview';
import { within, expect, waitFor, userEvent } from 'storybook/test';
import { useNavigate } from 'react-router';
import RouteAccessibleNavigation from './routeAccessibleNavigation';

/**
 * `RouteAccessibleNavigation` is a non-visual accessibility helper. It renders a
 * visually-hidden `role="status"` / `aria-live="polite"` region that announces the
 * current page title to assistive technology after each route change. It is included
 * in Storybook because it affects screen-reader behaviour during migration even
 * though it has no visible surface.
 */
const meta = preview.meta({
  title: 'Components/Utilities/RouteAccessibleNavigation',
  component: RouteAccessibleNavigation,
  parameters: {
    layout: 'centered',
    // The default preview decorator supplies a router so useLocation resolves.
    portal: {
      initialEntries: ['/dashboard'],
    },
  },
});

const NavigateToRoot = () => {
  const navigate = useNavigate();

  return (
    <button
      type='button'
      onClick={() => {
        void navigate('/');
      }}
    >
      Open root route
    </button>
  );
};

export const RootRouteAnnouncement = meta.story({
  render: () => (
    <>
      <RouteAccessibleNavigation />
      <NavigateToRoot />
    </>
  ),
  play: async ({ canvasElement }) => {
    const previousTitle = document.title;
    const canvas = within(canvasElement);
    document.title = '';

    try {
      await userEvent.click(
        canvas.getByRole('button', { name: 'Open root route' }),
      );
      await expect(canvas.getByRole('status')).toHaveTextContent(
        'Navigated to page.',
      );
    } finally {
      document.title = previousTitle;
    }
  },
});

export const LiveRegion = meta.story({
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    // The announcer is a polite live region exposed to assistive technology only.
    const status = canvas.getByRole('status');

    await expect(status).toHaveAttribute('aria-live', 'polite');
    await expect(status).toHaveClass('visually-hidden');

    // The announcement itself, not just the region's presence. The component seeds the
    // region with document.title and replaces it from a 100ms setTimeout, so this is the
    // only assertion here that reaches the settled state - and the one that stops that
    // timer firing after the story has ended.
    await waitFor(() =>
      expect(status).toHaveTextContent(/^Navigated to .* page\.$/),
    );
  },
});
