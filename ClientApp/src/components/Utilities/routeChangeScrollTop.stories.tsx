import preview from '../../../../.storybook/preview';
import { useNavigate } from 'react-router';
import { waitFor, expect, userEvent, within } from 'storybook/test';
import RouteChangeScrollTop from './routeChangeScrollTop';

const NavigateTo = ({ destination }: { destination: string }) => {
  const navigate = useNavigate();

  return (
    <button
      type='button'
      onClick={() => {
        void navigate(destination);
      }}
    >
      Open destination
    </button>
  );
};

const meta = preview.meta({
  title: 'Components/Utilities/RouteChangeScrollTop',
  component: RouteChangeScrollTop,
  render: () => (
    <>
      <RouteChangeScrollTop />
      <main id='page-top' tabIndex={-1}>
        <h1 id='page-title' tabIndex={-1}>
          Starting page
        </h1>
        <NavigateTo destination='/next' />
      </main>
    </>
  ),
});

export const FocusesPageTitleAfterNavigation = meta.story({
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await userEvent.click(
      canvas.getByRole('button', { name: 'Open destination' }),
    );
    await waitFor(() =>
      expect(document.activeElement).toHaveAttribute('id', 'page-title'),
    );
  },
});

export const FocusesPageTopWhenNoTitleExists = meta.story({
  render: () => (
    <>
      <RouteChangeScrollTop />
      <main id='page-top' tabIndex={-1}>
        <p>There is no page heading in this view.</p>
        <NavigateTo destination='/next' />
      </main>
    </>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await userEvent.click(
      canvas.getByRole('button', { name: 'Open destination' }),
    );
    await waitFor(() =>
      expect(document.activeElement).toHaveAttribute('id', 'page-top'),
    );
  },
});
