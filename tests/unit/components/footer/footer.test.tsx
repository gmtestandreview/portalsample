import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router';
import { describe, expect, it } from 'vitest';
import Footer from '@/components/Footer';

const FOOTER_DIALOG_CASES = [
  {
    buttonName: 'Terms of use',
    dialogTitle: 'Portal Terms of Use',
    bodyText: '1. General',
  },
  {
    buttonName: 'Privacy',
    dialogTitle: 'Privacy collection statement',
    bodyText: 'The Privacy Act and your personal information',
  },
  {
    buttonName: 'Accessibility',
    dialogTitle: 'Accessibility',
    bodyText: 'Portable Document Format',
  },
];

const renderFooter = () =>
  render(
    <MemoryRouter>
      <Footer />
    </MemoryRouter>,
  );

describe('footer', () => {
  it('renders its landmark, crest, navigation, and closed dialogs', () => {
    expect.hasAssertions();

    renderFooter();

    expect({
      footerText: screen.getByRole('contentinfo').textContent,
      crestAlt: screen.getByRole('img').getAttribute('alt'),
      helpGuideHref: screen
        .getByRole('link', { name: 'Help guide' })
        .getAttribute('href'),
      buttonCount: screen.getAllByRole('button').length,
      dialogCount: screen.queryAllByRole('dialog').length,
    }).toStrictEqual({
      footerText: expect.stringContaining('Commonwealth of Australia'),
      crestAlt: 'Australian Government Coat of Arms',
      helpGuideHref: '/help-guide',
      buttonCount: 3,
      dialogCount: 0,
    });
  });

  it.each(FOOTER_DIALOG_CASES)(
    'opens and closes the $buttonName dialog',
    async ({ buttonName, dialogTitle, bodyText }) => {
      expect.hasAssertions();

      const user = userEvent.setup();
      renderFooter();

      const trigger = screen.getByRole('button', { name: buttonName });

      expect(trigger).not.toBeDisabled();

      await user.click(trigger);

      expect(
        await screen.findByRole('dialog', { name: dialogTitle }),
      ).toHaveTextContent(bodyText);

      await user.click(screen.getByTestId('close-button'));

      await waitFor(() => {
        expect(
          screen.queryByRole('dialog', { name: dialogTitle }),
        ).not.toBeInTheDocument();
      });
    },
  );
});
