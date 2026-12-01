import { fireEvent, render, renderHook, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { describe, expect, it, vi } from 'vitest';
import type { PropsWithChildren } from 'react';
import {
  AccountDispatchCtx,
  AccountDispatchContext,
  AccountStateCtx,
  AccountStateContext,
} from '@/authentication/accountContext';
import {
  showReportLink,
  showReportRecalibrationLink,
} from '@/authorisation/statusPermissions';
import { ModalDispatchContext } from '@/components/modals/ModalContext';
import CustomBreadcrumb from '@/components/Breadcrumb';
import ProgressBar from '@/components/Progress/ProgressBar';
import {
  formattedDate,
  resolveRequestHeading,
  useDashboardItemControls,
} from '@/components/RequestList/requestListUtils';
import { DashboardItemStatus, ReportStatus } from '@/routes/common/enums';
import { handleModalKeyDown } from '@/components/Utilities/handleModalKeyDown';
import VisibilityTrimmed from '@/components/Utilities/visibilityTrimmed';

const attachModalKeyDown = (container: HTMLElement) => {
  container.addEventListener('keydown', (event) => {
    handleModalKeyDown(event as unknown as React.KeyboardEvent<HTMLDivElement>);
  });
};

describe('authz target components and utilities', () => {
  it('trims children when visibility is false and renders them when visible', () => {
    expect.hasAssertions();

    const { rerender } = render(
      <VisibilityTrimmed isVisible={false}>
        <span>Visible content</span>
      </VisibilityTrimmed>,
    );

    expect(screen.queryByText('Visible content')).not.toBeInTheDocument();

    rerender(
      <VisibilityTrimmed isVisible>
        <span>Visible content</span>
      </VisibilityTrimmed>,
    );

    expect(screen.getByText('Visible content')).toBeInTheDocument();
  });

  it('wraps focus from the last control to the first on Tab', () => {
    expect.hasAssertions();

    render(
      <div role='dialog' tabIndex={-1}>
        <button type='button'>First</button>
        <button type='button'>Last</button>
      </div>,
    );
    attachModalKeyDown(screen.getByRole('dialog'));
    const focusableRects = vi
      .spyOn(HTMLElement.prototype, 'getClientRects')
      .mockReturnValue({ length: 1 } as DOMRectList);
    const first = screen.getByRole('button', { name: 'First' });
    const last = screen.getByRole('button', { name: 'Last' });

    last.focus();
    fireEvent.keyDown(screen.getByRole('dialog'), { key: 'Tab' });

    expect(document.activeElement).toBe(first);

    focusableRects.mockRestore();
  });

  it('wraps reverse focus from the first control to the last on Shift+Tab', () => {
    expect.hasAssertions();

    render(
      <div role='dialog' tabIndex={-1}>
        <button type='button'>First</button>
        <button type='button'>Last</button>
      </div>,
    );
    attachModalKeyDown(screen.getByRole('dialog'));
    const focusableRects = vi
      .spyOn(HTMLElement.prototype, 'getClientRects')
      .mockReturnValue({ length: 1 } as DOMRectList);
    const first = screen.getByRole('button', { name: 'First' });
    const last = screen.getByRole('button', { name: 'Last' });

    first.focus();
    fireEvent.keyDown(screen.getByRole('dialog'), {
      key: 'Tab',
      shiftKey: true,
    });

    expect(document.activeElement).toBe(last);

    focusableRects.mockRestore();
  });

  it('leaves focus unchanged for other keys and already handled Tab events', () => {
    expect.hasAssertions();

    render(
      <div role='dialog' tabIndex={-1}>
        <button type='button'>First</button>
        <button type='button'>Last</button>
      </div>,
    );
    attachModalKeyDown(screen.getByRole('dialog'));
    const first = screen.getByRole('button', { name: 'First' });
    const last = screen.getByRole('button', { name: 'Last' });

    last.focus();
    fireEvent.keyDown(screen.getByRole('dialog'), { key: 'ArrowRight' });

    expect(document.activeElement).toBe(last);

    const handledTab = new KeyboardEvent('keydown', {
      bubbles: true,
      cancelable: true,
      key: 'Tab',
    });
    handledTab.preventDefault();
    screen.getByRole('dialog').dispatchEvent(handledTab);

    expect(document.activeElement).toBe(last);
    expect(handledTab.defaultPrevented).toBe(true);
    expect(first).not.toHaveFocus();
  });

  it('focuses the dialog when no eligible focus controls exist', () => {
    expect.hasAssertions();

    render(
      <div role='dialog' tabIndex={-1}>
        <button disabled type='button'>
          Disabled
        </button>
      </div>,
    );
    const dialog = screen.getByRole('dialog');
    attachModalKeyDown(dialog);
    const focusableRects = vi
      .spyOn(HTMLElement.prototype, 'getClientRects')
      .mockReturnValue({ length: 1 } as DOMRectList);

    fireEvent.keyDown(screen.getByRole('dialog'), { key: 'Tab' });

    expect(document.activeElement).toBe(dialog);

    focusableRects.mockRestore();
  });

  it('renders accessible breadcrumbs', () => {
    expect.hasAssertions();

    render(
      <MemoryRouter>
        <CustomBreadcrumb
          ariaLabel='Application trail'
          containerClassName='breadcrumb-shell'
          breadcrumbs={[{ text: 'Home', to: '/' }, { text: 'Current page' }]}
        />
      </MemoryRouter>,
    );

    expect(
      screen.getByRole('navigation', { name: 'Application trail' }),
    ).toHaveClass('breadcrumb-shell');
    expect(screen.getByRole('link', { name: 'Home' })).toHaveAttribute(
      'href',
      '/',
    );
    expect(screen.getByText('Current page')).toHaveAttribute(
      'aria-current',
      'page',
    );
  });

  it('requires links for breadcrumbs before the current page', () => {
    expect.hasAssertions();

    expect(() =>
      render(
        <MemoryRouter>
          <CustomBreadcrumb
            breadcrumbs={[{ text: 'Missing destination' }, { text: 'Current' }]}
          />
        </MemoryRouter>,
      ),
    ).toThrow('Breadcrumb item "Missing destination" must include "to"');
  });

  it('renders no breadcrumb navigation when the list is empty', () => {
    expect.hasAssertions();

    const { container } = render(<CustomBreadcrumb breadcrumbs={[]} />);

    expect(container).toBeEmptyDOMElement();
  });

  it('clamps progress values and uses a fallback label for blank status text', () => {
    expect.hasAssertions();

    const { rerender } = render(<ProgressBar percent={125} status='  ' />);
    const progress = screen.getByRole<HTMLProgressElement>('progressbar', {
      name: 'Upload progress',
    });

    expect(progress.value).toBe(100);
    expect(progress).toHaveAttribute('aria-valuetext', '100%');

    rerender(<ProgressBar percent={-10} status='Uploading' />);

    expect(
      screen.getByRole('progressbar', { name: 'Uploading' }),
    ).toHaveProperty('value', 0);

    rerender(<ProgressBar percent={Number.NaN} status='Uploading' />);

    expect(
      screen.getByRole('progressbar', { name: 'Uploading' }),
    ).toHaveProperty('value', 0);
  });

  it('formats optional dates and chooses request headings from status and quote details', () => {
    expect.hasAssertions();

    expect(formattedDate(undefined)).toBe('');
    expect(formattedDate('2025-03-15T12:00:00.000Z')).toBe('15 Mar 2025');
    expect(
      resolveRequestHeading(
        DashboardItemStatus.ReportIssued,
        undefined,
        'Instrument report',
      ),
    ).toBe('Instrument report');
    expect(
      resolveRequestHeading(
        undefined,
        { manufacturer: 'Acme', model: 'X2' },
        undefined,
      ),
    ).toBe('Acme X2');
    expect(
      resolveRequestHeading(
        DashboardItemStatus.QuoteAvailable,
        undefined,
        'Unused artefact title',
      ),
    ).toBe('Draft Request For Quote');
  });

  it('dispatches request deletion only when a request id and modal dispatcher exist', () => {
    expect.hasAssertions();

    const setShowRFQDeleteModal =
      vi.fn<(_show: boolean, _id: string) => void>();
    const dispatch = {
      setShowBranchSelector: vi.fn<(_show: boolean) => void>(),
      setShowRFQDeleteModal,
      setShowRFQSelectModal:
        vi.fn<(_show: boolean, _id: string, _path: string) => void>(),
    };
    const wrapper = ({ children }: PropsWithChildren) => (
      <MemoryRouter>
        <ModalDispatchContext.Provider value={dispatch}>
          {children}
        </ModalDispatchContext.Provider>
      </MemoryRouter>
    );
    const { result: withReference } = renderHook(
      () => useDashboardItemControls('RFQ-1'),
      { wrapper },
    );

    withReference.current.onShowRFQDeleteModalClick();

    expect(setShowRFQDeleteModal).toHaveBeenCalledWith(true, 'RFQ-1');

    setShowRFQDeleteModal.mockClear();
    const { result: withoutReference } = renderHook(
      () => useDashboardItemControls(undefined),
      { wrapper },
    );

    withoutReference.current.onShowRFQDeleteModalClick();

    expect(setShowRFQDeleteModal).not.toHaveBeenCalled();
  });

  it('shows report links only for statuses that permit them', () => {
    expect.hasAssertions();

    expect([
      showReportLink(undefined),
      showReportLink(ReportStatus.Withdrawn),
      showReportLink(ReportStatus.NotIssued),
      showReportLink(ReportStatus.Issued),
    ]).toStrictEqual([false, false, false, true]);
    expect([
      showReportRecalibrationLink(undefined),
      showReportRecalibrationLink('Report is not issued'),
      showReportRecalibrationLink(DashboardItemStatus.ReportWithdrawn),
      showReportRecalibrationLink(DashboardItemStatus.ReportIssued),
    ]).toStrictEqual([false, false, false, true]);
  });

  it('keeps the account context aliases pointed at the exported contexts', () => {
    expect.hasAssertions();

    expect(AccountStateCtx).toBe(AccountStateContext);
    expect(AccountDispatchCtx).toBe(AccountDispatchContext);
  });
});
