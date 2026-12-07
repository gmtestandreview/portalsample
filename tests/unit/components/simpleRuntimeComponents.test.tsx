import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, useLocation } from 'react-router';
import { describe, expect, it, vi } from 'vitest';
import { CustomAccordion, CustomAccordionBody } from '@/components/Accordion';
import {
  AlertBasic,
  AlertError,
  AlertInfo,
  AlertSuccess,
  AlertWarning,
} from '@/components/Alert';
import NotificationMessage from '@/components/Alert/NotificationMessage';
import BlockUISpinner from '@/components/BlockUISpinner';
import Breadcrumb from '@/components/Breadcrumb';
import BackToDashboardButton from '@/components/Buttons/BackToDashboardButton';
import EditButton from '@/components/Buttons/EditButton';
import LinkButton from '@/components/Buttons/LinkButton';
import Home from '@/components/Home';
import InTextLink from '@/components/InTextLink';
import PaginationHeader from '@/components/PaginationHeader';
import Welcome from '@/components/Welcome';
import { useAccountState } from '@/authentication/hooks';
import { NotificationSeverity } from '@/storage/types';

vi.mock(
  import('@/components/get-started/get-started'),
  () =>
    ({
      default: () => <main>Get started content</main>,
    }) satisfies __ExactMockModule<__TestMockModule54>,
);

vi.mock(
  import('@/authentication/hooks'),
  () =>
    ({
      useAccountState: vi.fn<typeof useAccountState>(),
    }) satisfies __ExactMockModule<__TestMockModule26>,
);

const renderWithRouter = (ui: React.ReactNode) =>
  render(<MemoryRouter>{ui}</MemoryRouter>);

const LocationDisplay = () => {
  const location = useLocation();
  return <p>{location.pathname}</p>;
};

const resetSimpleRuntimeMocks = () => {
  vi.mocked(useAccountState).mockReturnValue(null);
};

describe('simple reusable runtime components', () => {
  it('home delegates to the get started entry content', () => {
    expect.hasAssertions();

    resetSimpleRuntimeMocks();

    renderWithRouter(<Home />);

    expect(screen.getByRole('main')).toHaveTextContent('Get started content');
  });

  it('renders accordion header parts and custom container/body classes', () => {
    expect.hasAssertions();

    resetSimpleRuntimeMocks();

    const { container } = render(
      <CustomAccordion id='quote-accordion' containerClassName='quote-wrapper'>
        <CustomAccordionBody
          id='quote-section'
          eventKey='0'
          name='Quote details'
          namePartTwo={<span>Required</span>}
          namePartTwoClassName='text-muted'
          namePartThree='Reference ABC-123'
          namePartThreeClassName='reference-line'
          className='quote-body'
        >
          Calibration request details
        </CustomAccordionBody>
      </CustomAccordion>,
    );

    expect(container.querySelector('#quote-accordion')).toHaveClass(
      'quote-wrapper',
    );
    expect(
      screen.getByRole('button', {
        name: /Quote details\s*Required\s*Reference ABC-123/i,
      }),
    ).toBeInTheDocument();
    expect(screen.getByText('Required').parentElement).toHaveClass(
      'text-muted',
    );
    expect(screen.getByText('Reference ABC-123')).toHaveClass('reference-line');
    expect(
      screen
        .getByText('Calibration request details')
        .closest('.accordion-body'),
    ).toHaveClass('quote-body');
  });

  it('renders right-side header content with its custom class', () => {
    expect.hasAssertions();

    resetSimpleRuntimeMocks();

    render(
      <CustomAccordion>
        <CustomAccordionBody
          eventKey='0'
          name='Application status'
          nameRHS={<span>Under review</span>}
          nameRHSClassName='status-pill'
        >
          Application status details
        </CustomAccordionBody>
      </CustomAccordion>,
    );

    expect(screen.getByText('Under review')).toBeVisible();
    expect(screen.getByText('Under review').parentElement).toHaveClass(
      'status-pill',
    );
  });

  it('renders accordion content without optional header parts or wrapper classes', () => {
    expect.hasAssertions();

    resetSimpleRuntimeMocks();

    const { container } = render(
      <CustomAccordion id='simple-accordion'>
        <CustomAccordionBody eventKey='0' name='Simple section'>
          Simple content
        </CustomAccordionBody>
      </CustomAccordion>,
    );

    expect(container.querySelector('#simple-accordion')).toHaveAttribute(
      'class',
      '',
    );
    expect(
      screen.getByRole('button', { name: 'Simple section' }),
    ).toBeInTheDocument();
    expect(screen.getByText('Simple content')).toBeInTheDocument();
  });

  it('keeps one accordion section expanded and lets the open section collapse', async () => {
    expect.assertions(5);

    resetSimpleRuntimeMocks();

    const user = userEvent.setup();
    render(
      <CustomAccordion>
        <CustomAccordionBody eventKey='0' name='First section'>
          First content
        </CustomAccordionBody>
        <CustomAccordionBody eventKey='1' name='Second section'>
          Second content
        </CustomAccordionBody>
      </CustomAccordion>,
    );

    const firstSection = screen.getByRole('button', { name: 'First section' });
    const secondSection = screen.getByRole('button', {
      name: 'Second section',
    });

    expect(firstSection).toHaveAttribute('aria-expanded', 'true');
    expect(secondSection).toHaveAttribute('aria-expanded', 'false');

    await user.click(secondSection);

    expect(firstSection).toHaveAttribute('aria-expanded', 'false');
    expect(secondSection).toHaveAttribute('aria-expanded', 'true');

    await user.click(secondSection);

    expect(secondSection).toHaveAttribute('aria-expanded', 'false');
  });

  it('dismisses closeable alerts and invokes the close callback', async () => {
    expect.hasAssertions();

    resetSimpleRuntimeMocks();

    const user = userEvent.setup();
    const onClose = vi.fn<() => void>();

    render(
      <AlertWarning canClose onClose={onClose}>
        Review this warning
      </AlertWarning>,
    );
    await user.click(screen.getByRole('button', { name: 'Close alert' }));

    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('resets a dismissed alert when the message changes', async () => {
    expect.hasAssertions();

    resetSimpleRuntimeMocks();

    const user = userEvent.setup();
    const { rerender } = render(<AlertInfo canClose>First message</AlertInfo>);

    await user.click(screen.getByRole('button', { name: 'Close alert' }));

    rerender(<AlertInfo canClose>Second message</AlertInfo>);

    expect(screen.getByText('Second message')).toBeInTheDocument();
  });

  it.each([
    [AlertSuccess, 'Saved', 'polite', 'alert-success'],
    [AlertInfo, 'Information', 'polite', 'alert-info'],
    [AlertWarning, 'Warning', 'polite', 'alert-warning'],
    [AlertError, 'Failed', 'assertive', 'alert-danger'],
    [AlertBasic, 'Important', 'off', 'alert-basic'],
  ])(
    'renders the %s alert variant with live-region behavior',
    (Component, message, ariaLive, className) => {
      expect.hasAssertions();

      resetSimpleRuntimeMocks();

      render(<Component testId='alert-message'>{message}</Component>);

      const alert = screen.getByTestId('alert-message');

      expect(alert).toHaveTextContent(message);
      expect(alert).toHaveAttribute('aria-live', ariaLive);
      expect(alert).toHaveClass(className);
    },
  );

  it.each([
    [
      NotificationSeverity.Success,
      'notif-success-message',
      'Saved successfully',
      'icon-tick',
    ],
    [
      NotificationSeverity.Information,
      'notif-info-message',
      'For your information',
      'icon-info',
    ],
    [
      NotificationSeverity.Warning,
      'notif-warning-message',
      'Check this warning',
      'icon-warning',
    ],
    [
      NotificationSeverity.Error,
      'notif-error-message',
      'Save failed',
      'icon-warning',
    ],
    [undefined, 'notif-error-message', 'Unknown severity', 'icon-warning'],
  ])(
    'renders notification messages for %s severity',
    (severity, id, message, iconClassName) => {
      expect.hasAssertions();

      resetSimpleRuntimeMocks();

      const onClose = vi.fn<() => void>();
      const { container } = render(
        <NotificationMessage
          severity={severity}
          message={<strong>{message}</strong>}
          canClose
          onClose={onClose}
          role='status'
          ariaLive='assertive'
        />,
      );

      const notification = screen.getByRole('status');

      expect(notification).toHaveAttribute('id', id);
      expect(notification).toHaveTextContent(message);
      expect(container.querySelector(`.${iconClassName}`)).toBeInTheDocument();
      expect(notification).toHaveAttribute('aria-live', 'assertive');
    },
  );

  it('uses a supplied notification id instead of the default id', () => {
    expect.hasAssertions();

    resetSimpleRuntimeMocks();

    const { container } = render(
      <NotificationMessage
        id='custom-notification'
        severity={NotificationSeverity.Success}
        message='Saved with a custom id'
      />,
    );

    const notification = container.querySelector('#custom-notification');

    expect(notification).toHaveTextContent('Saved with a custom id');
    expect(notification).toHaveAttribute('role', 'alert');
  });

  it('uses assertive error semantics when notification severity is missing', () => {
    expect.hasAssertions();

    resetSimpleRuntimeMocks();

    render(<NotificationMessage message='Unknown failure' />);

    const notification = screen.getByRole('alert');

    expect(notification).toHaveAttribute('aria-live', 'assertive');
    expect(notification).toHaveTextContent('Unknown failure');
  });

  it('renders full-page and partial block UI spinners with different announcement priority', () => {
    expect.hasAssertions();

    resetSimpleRuntimeMocks();

    const { rerender } = render(
      <BlockUISpinner>Loading the page</BlockUISpinner>,
    );

    expect(screen.getByRole('alert')).toHaveAttribute('aria-live', 'assertive');
    expect(screen.getByText('Loading the page')).toBeInTheDocument();

    rerender(<BlockUISpinner partial>Loading this panel</BlockUISpinner>);

    expect(screen.getByRole('alert')).toHaveAttribute('aria-live', 'polite');
    expect(screen.getByText('Loading this panel')).toBeInTheDocument();
  });

  it('renders breadcrumb links and marks the current page', () => {
    expect.hasAssertions();

    resetSimpleRuntimeMocks();

    renderWithRouter(
      <Breadcrumb
        ariaLabel='Request trail'
        containerClassName='mt-3'
        breadcrumbs={[
          { text: 'Dashboard', to: '/dashboard' },
          { text: 'Request details' },
        ]}
      />,
    );

    const navigation = screen.getByRole('navigation', {
      name: 'Request trail',
    });

    expect(navigation).toHaveClass('mt-3');
    expect(navigation.querySelector('.custom-breadcrumb')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Dashboard' })).toHaveAttribute(
      'href',
      '/dashboard',
    );
    expect(screen.getByText('Request details')).toHaveAttribute(
      'aria-current',
      'page',
    );
  });

  it('renders no breadcrumb when there are no breadcrumb items', () => {
    expect.hasAssertions();

    resetSimpleRuntimeMocks();

    const { container } = renderWithRouter(<Breadcrumb breadcrumbs={[]} />);

    expect(container).toBeEmptyDOMElement();
  });

  it('requires non-current breadcrumb items to provide a destination', () => {
    expect.hasAssertions();

    resetSimpleRuntimeMocks();

    expect(() =>
      Breadcrumb({
        breadcrumbs: [{ text: 'Missing link' }, { text: 'Current page' }],
      }),
    ).toThrow('Breadcrumb item "Missing link" must include "to"');
  });

  it('renders a dashboard link with supplied wrapper and link classes', () => {
    expect.hasAssertions();

    resetSimpleRuntimeMocks();

    const { container } = renderWithRouter(
      <BackToDashboardButton containerClassName='mt-4' className='wide-link' />,
    );

    expect(container.firstElementChild).toHaveClass('mt-4');
    expect(
      screen.getByRole('link', { name: /Back to dashboard/i }),
    ).toHaveAttribute('href', '/dashboard');
    expect(screen.getByTestId('back-button')).toHaveClass('wide-link');
  });

  it('navigates from EditButton when a link is supplied', async () => {
    expect.hasAssertions();

    resetSimpleRuntimeMocks();

    const user = userEvent.setup();
    renderWithRouter(
      <>
        <EditButton link='/profile/edit' />
        <LocationDisplay />
      </>,
    );
    await user.click(screen.getByRole('button', { name: 'Edit this section' }));

    expect(screen.getByText('/profile/edit')).toBeInTheDocument();
  });

  it('leaves the current route unchanged when EditButton has no link', async () => {
    expect.hasAssertions();

    resetSimpleRuntimeMocks();

    const user = userEvent.setup();
    renderWithRouter(
      <>
        <EditButton />
        <LocationDisplay />
      </>,
    );
    await user.click(screen.getByRole('button', { name: 'Edit this section' }));

    expect(screen.getByText('/')).toBeInTheDocument();
  });

  it('renders LinkButton as an external anchor', async () => {
    expect.hasAssertions();

    resetSimpleRuntimeMocks();

    const user = userEvent.setup();
    const onClick = vi.fn<() => void>();
    renderWithRouter(
      <LinkButton
        as='a'
        href='https://measurement.gov.au'
        target='_blank'
        onClick={onClick}
      >
        NMI website
      </LinkButton>,
    );

    const externalButtonLink = screen.getByRole('link', {
      name: 'NMI website',
    });

    expect(externalButtonLink).toHaveAttribute(
      'href',
      'https://measurement.gov.au',
    );
    expect(externalButtonLink).toHaveAttribute('target', '_blank');
    expect(externalButtonLink).toHaveClass('btn-nmi-primary');

    await user.click(externalButtonLink);

    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('renders LinkButton as an internal router link', () => {
    expect.hasAssertions();

    resetSimpleRuntimeMocks();

    renderWithRouter(
      /* LinkButton's `as` prop is component-specific and never becomes the rendered host element; eslint-react 5.20.2 lowercases 'Link' and mistakes it for the void <link> tag */
      <LinkButton
        as='Link'
        to='/dashboard'
        variant='secondary'
        className='dashboard-button'
      >
        Dashboard
      </LinkButton>,
    );

    const internalLink = screen.getByRole('link', { name: 'Dashboard' });

    expect(internalLink).toHaveAttribute('href', '/dashboard');
    expect(internalLink).toHaveClass('btn-secondary', 'dashboard-button');
  });

  it('uses the default button variant for internal LinkButton links', () => {
    expect.hasAssertions();

    resetSimpleRuntimeMocks();

    renderWithRouter(
      // LinkButton's `as` prop is component-specific and never becomes the rendered host element; eslint-react 5.20.2 lowercases 'Link' and mistakes it for the void <link> tag
      <LinkButton as='Link' to='/help'>
        Help
      </LinkButton>,
    );

    expect(screen.getByRole('link', { name: 'Help' })).toHaveClass(
      'btn-nmi-primary',
    );
  });

  it('adds external-link affordances only for links that open in a new tab', () => {
    expect.hasAssertions();

    resetSimpleRuntimeMocks();

    const { rerender } = render(
      <InTextLink href='https://example.gov.au' target='_blank'>
        External resource
      </InTextLink>,
    );

    expect(
      screen.getByRole('link', {
        name: /External resource\s*Opens in a new tab/i,
      }),
    ).toHaveAttribute('rel', 'nofollow noreferrer noopener');

    rerender(<InTextLink href='/help'>Internal resource</InTextLink>);

    expect(
      screen.getByRole('link', { name: 'Internal resource' }),
    ).not.toHaveAttribute('rel');
    expect(screen.queryByText('Opens in a new tab')).not.toBeInTheDocument();
  });

  it('shows pagination ranges and hides the summary when there are no results', () => {
    expect.hasAssertions();

    resetSimpleRuntimeMocks();

    const { rerender } = render(
      <PaginationHeader totalCount={25} pageSize={10} currentPage={3} />,
    );

    expect(screen.getByText('21 - 25')).toBeInTheDocument();
    expect(screen.getByText('25')).toBeInTheDocument();
    expect(screen.getByText('Results')).toHaveClass('visually-hidden');

    rerender(<PaginationHeader totalCount={0} pageSize={10} currentPage={1} />);

    expect(screen.getByText(/Displaying/i)).toHaveAttribute('hidden');
  });

  it('shows a full pagination range before the final page', () => {
    expect.hasAssertions();

    resetSimpleRuntimeMocks();

    render(<PaginationHeader totalCount={25} pageSize={10} currentPage={1} />);

    expect(screen.getByText('1 - 10')).toBeInTheDocument();
  });

  it('renders the welcome banner with a given name when account details are available', () => {
    expect.hasAssertions();

    resetSimpleRuntimeMocks();

    vi.mocked(useAccountState).mockReturnValue({
      details: {
        givenName: 'Alex',
      },
    } as ReturnType<typeof useAccountState>);

    render(<Welcome />);

    expect(screen.getByTestId('welcome-banner')).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: /Welcome Alex/i }),
    ).toBeInTheDocument();
  });

  it('renders the welcome banner without a name when account details are absent', () => {
    expect.hasAssertions();

    resetSimpleRuntimeMocks();

    vi.mocked(useAccountState).mockReturnValue(
      {} as ReturnType<typeof useAccountState>,
    );

    render(<Welcome />);

    expect(
      screen.getByRole('heading', { name: 'Welcome' }),
    ).toBeInTheDocument();
  });
});
