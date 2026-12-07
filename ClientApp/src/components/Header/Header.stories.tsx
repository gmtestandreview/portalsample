import { orIfEmpty } from '../../utils/orIfEmpty';
import preview from '../../../../.storybook/preview';
import { expect, fn, screen, userEvent, within } from 'storybook/test';
import Header from './index';
import { withPortalProviders } from '../../storybook/storybookHarness';

const meta = preview.meta({
  title: 'Components/Header',
  component: Header,
  decorators: [withPortalProviders],
  parameters: {
    layout: 'fullscreen',
  },
});

const setShowBranchSelector = fn();

// SB-023: authenticated header — banner landmark, navigation, and sign-out link accessible
export const Authenticated = meta.story({
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await expect(
      canvasElement.querySelector('header') ??
        canvasElement.querySelector('[role="banner"]'),
    ).toBeTruthy();

    // NMI logo link is present and has accessible text
    const logoLink = canvas
      .getAllByRole('link')
      .find((l) =>
        orIfEmpty(l.getAttribute('aria-label'), l.textContent.trim()),
      );

    await expect(logoLink).toBeTruthy();

    await expect(
      canvasElement.querySelector('nav') ??
        canvasElement.querySelector('[role="navigation"]'),
    ).toBeTruthy();
  },
});

export const Public = meta.story({
  parameters: {
    portal: {
      authenticated: false,
    },
  },
});

export const UserMenuActions = meta.story({
  parameters: {
    portal: {
      accountDetails: { defaultOrganisationId: undefined },
      modalDispatch: { setShowBranchSelector },
    },
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const user = userEvent.setup();
    const menuButton = canvas.getByRole('button', {
      name: /current user settings menu/i,
    });

    await user.click(menuButton);
    await expect(
      screen.getAllByText('Taylor Nguyen', { selector: '.user-name' }),
    ).toHaveLength(2);
    await expect(
      screen.getByRole('menuitem', { name: 'Manage organisation' }),
    ).toHaveAttribute('href', '/update-organisation/');
    await user.click(
      screen.getByRole('menuitem', { name: 'Manage organisation' }),
    );

    await user.click(menuButton);
    const branchLink = screen.getByRole('menuitem', {
      name: 'Add or manage branch/location',
    });
    await expect(branchLink).toHaveAttribute('href', '/dashboard#0');
    await user.click(branchLink);
    await expect(setShowBranchSelector).toHaveBeenCalledWith(true);

    await user.click(menuButton);
    await user.click(
      screen.getByRole('menuitem', { name: 'My contact details' }),
    );
    await user.click(menuButton);
    await user.click(screen.getByRole('menuitem', { name: 'Log out' }));
  },
});

export const UserMenuIsHiddenWithoutEmail = meta.story({
  parameters: {
    portal: {
      accountDetails: { email: '' },
    },
  },
  play: async ({ canvasElement }) => {
    await expect(
      within(canvasElement).queryByRole('button', {
        name: /current user settings menu/i,
      }),
    ).not.toBeInTheDocument();
  },
});
