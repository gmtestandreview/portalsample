import { act, fireEvent, render, screen } from '@testing-library/react';
import vm from 'node:vm';
import { describe, expect, it, vi } from 'vitest';
import { MemoryRouter } from 'react-router';
import BackToTopButton from '@/components/Utilities/backToTopButton';
import ContactLink from '@/components/Utilities/ContactLink';
import DeliveryInstructions from '@/components/Utilities/deliveryInstructions';
import useBodyClass from '@/components/Utilities/useBodyClass';
import useDebounce from '@/components/Utilities/useDebounce';
import { expectContactRecoveryLinks } from '../helpers/contactRecoveryLinks';

const BodyClassHarness = ({ className }: { className: string | string[] }) => {
  useBodyClass(className);
  return <div>Body class harness</div>;
};

const DebounceHarness = ({
  value,
  delay,
}: {
  value: string;
  delay: number;
}) => {
  const debouncedValue = useDebounce(value, delay);
  return <p>{debouncedValue}</p>;
};

const resetUtilityTestState = () => {
  vi.useRealTimers();
  document.body.className = '';
};

const bodyClassCases: {
  scenario: string;
  className: string | string[];
  expectedClasses: string[];
}[] = [
  {
    scenario: 'a single class',
    className: 'print-mode',
    expectedClasses: ['print-mode'],
  },
  {
    scenario: 'multiple classes',
    className: ['wizard', 'compact'],
    expectedClasses: ['wizard', 'compact'],
  },
  {
    scenario: 'an array from another DOM realm',
    className: vm.runInNewContext('["wizard", "compact"]') as string[],
    expectedClasses: ['wizard', 'compact'],
  },
];

describe('utility runtime components and hooks', () => {
  it('renders contact recovery actions', () => {
    expect.hasAssertions();

    resetUtilityTestState();

    render(
      <MemoryRouter>
        <ContactLink />
      </MemoryRouter>,
    );

    expectContactRecoveryLinks();
  });

  it('scrolls and focuses the configured target from the back to top button', async () => {
    expect.hasAssertions();

    resetUtilityTestState();

    vi.useFakeTimers();
    const target = document.createElement('div');
    target.id = 'summary';
    target.tabIndex = -1;
    document.body.appendChild(target);
    const focus = vi.spyOn(target, 'focus');
    const scrollIntoView = vi.spyOn(target, 'scrollIntoView');

    render(<BackToTopButton to='#summary' className='mt-2' />);
    fireEvent.click(screen.getByRole('link', { name: 'Back to top' }));
    await act(() => vi.runOnlyPendingTimers());

    expect(screen.getByRole('link', { name: 'Back to top' })).toHaveAttribute(
      'href',
      '#summary',
    );
    expect(screen.getByRole('link', { name: 'Back to top' })).toHaveClass(
      'mt-2',
    );
    expect(scrollIntoView).toHaveBeenCalledWith({
      behavior: 'smooth',
      block: undefined,
    });
    expect(focus).toHaveBeenCalledWith();
  });

  it('renders the back-to-top landmark as a semantic nav element', () => {
    expect.hasAssertions();

    resetUtilityTestState();

    render(<BackToTopButton />);

    expect(
      screen.getByRole('navigation', { name: 'Back to top navigation' })
        .tagName,
    ).toBe('NAV');
  });

  it('renders delivery instructions only when text is supplied', () => {
    expect.hasAssertions();

    resetUtilityTestState();

    const { rerender } = render(
      <DeliveryInstructions deliveryInstructions='Use dock 3 on arrival.' />,
    );

    expect(
      screen.getByRole('heading', {
        name: 'NMI site specific receiving instructions',
      }),
    ).toBeInTheDocument();
    expect(screen.getByText('Use dock 3 on arrival.')).toBeInTheDocument();

    rerender(<DeliveryInstructions />);

    expect(
      screen.queryByRole('heading', {
        name: 'NMI site specific receiving instructions',
      }),
    ).not.toBeInTheDocument();
  });

  it.each(bodyClassCases)(
    'adds and removes $scenario',
    ({ className, expectedClasses }) => {
      expect.hasAssertions();

      resetUtilityTestState();

      const { unmount } = render(<BodyClassHarness className={className} />);

      expect(document.body).toHaveClass(...expectedClasses);

      unmount();

      for (const expectedClass of expectedClasses) {
        expect(document.body).not.toHaveClass(expectedClass);
      }
    },
  );

  it('returns the latest value after the debounce delay and cancels stale timers', async () => {
    expect.hasAssertions();

    resetUtilityTestState();

    vi.useFakeTimers();
    const { rerender } = render(<DebounceHarness value='first' delay={250} />);

    expect(screen.getByText('first')).toBeInTheDocument();

    rerender(<DebounceHarness value='second' delay={250} />);
    await act(() => vi.advanceTimersByTime(249));

    expect(screen.getByText('first')).toBeInTheDocument();

    rerender(<DebounceHarness value='third' delay={250} />);
    await act(() => vi.advanceTimersByTime(250));

    expect(screen.getByText('third')).toBeInTheDocument();
    expect(screen.queryByText('second')).not.toBeInTheDocument();
  });
});
