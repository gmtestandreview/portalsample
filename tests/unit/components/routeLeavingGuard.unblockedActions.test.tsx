import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import RouteLeavingGuard from '@/components/RouteLeavingGuard';

const resetBlocker = vi.fn<() => void>();
const proceedBlocker = vi.fn<() => void>();

vi.mock(
  import('react-router'),
  (() =>
    ({
      useBlocker: () => ({
        state: 'unblocked',
        reset: resetBlocker,
        proceed: proceedBlocker,
      }),
    }) satisfies __ExactMockModule<__TestMockModule11>) as unknown as __DynamicPartialMockFactory<__TestMockModule11>,
);

describe('routeLeavingGuard unblocked actions', () => {
  it('does not render close or confirm actions when navigation is unblocked', () => {
    expect.hasAssertions();

    render(<RouteLeavingGuard />);

    expect(screen.queryByTestId('prompt-save-modal')).not.toBeInTheDocument();
    expect(
      screen.queryByRole('button', { name: 'Cancel' }),
    ).not.toBeInTheDocument();
    expect(
      screen.queryByRole('button', { name: 'Discard changes' }),
    ).not.toBeInTheDocument();

    expect(resetBlocker).not.toHaveBeenCalled();
    expect(proceedBlocker).not.toHaveBeenCalled();
  });
});
