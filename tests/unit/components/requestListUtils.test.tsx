import { fireEvent, render, renderHook, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { describe, expect, it } from 'vitest';
import type { PropsWithChildren } from 'react';
import type { DashboardItemDto } from '@/api/web-api-client';
import { ModalDispatchContext } from '@/components/modals/ModalContext';
import {
  useDashboardItemControls,
  useDashboardRequestItem,
} from '@/components/RequestList/requestListUtils';
import { DashboardItemStatus } from '@/routes/common/enums';
import { createModalDispatch } from '../helpers/requestListFixtures';

const createWrapper = () => {
  const dispatch = createModalDispatch();
  const Wrapper = ({ children }: PropsWithChildren) => (
    <MemoryRouter>
      <ModalDispatchContext.Provider value={dispatch}>
        {children}
      </ModalDispatchContext.Provider>
    </MemoryRouter>
  );

  return { Wrapper, setShowRFQDeleteModal: dispatch.setShowRFQDeleteModal };
};

const DeleteLink = ({ referenceId }: Readonly<{ referenceId: string }>) => {
  const { onDelete } = useDashboardItemControls(referenceId);

  return (
    <a href='/dashboard' onClick={onDelete()}>
      Delete request
    </a>
  );
};

describe('requestListUtils dashboard hooks', () => {
  it('opens the delete modal and cancels link navigation from the delete handler', () => {
    expect.hasAssertions();

    const { Wrapper, setShowRFQDeleteModal } = createWrapper();
    render(<DeleteLink referenceId='RFQ-7' />, { wrapper: Wrapper });

    const navigationAllowed = fireEvent.click(
      screen.getByRole('link', { name: 'Delete request' }),
    );

    expect(navigationAllowed).toBe(false);
    expect(setShowRFQDeleteModal).toHaveBeenCalledExactlyOnceWith(
      true,
      'RFQ-7',
    );
  });

  it('combines the mapped status, heading, quote id, and controls for an issued report', () => {
    expect.hasAssertions();

    const { Wrapper, setShowRFQDeleteModal } = createWrapper();
    const request: DashboardItemDto = {
      referenceId: 'RFQ-9',
      status: DashboardItemStatus.ReportIssued,
      quote: { quotationId: 'Q-42' },
      requestForQuote: { manufacturer: 'Acme', model: 'X2' },
    };

    const { result } = renderHook(
      () => useDashboardRequestItem(request, 'Instrument report'),
      { wrapper: Wrapper },
    );

    expect(result.current).toMatchObject({
      referenceId: 'RFQ-9',
      mappedStatus: DashboardItemStatus.ReportIssued,
      heading: 'Instrument report',
      requestForQuoteId: 'Q-42',
    });

    result.current.onShowRFQDeleteModalClick();

    expect(setShowRFQDeleteModal).toHaveBeenCalledExactlyOnceWith(
      true,
      'RFQ-9',
    );
  });

  it('falls back to the draft heading and no quote id when the request has no details', () => {
    expect.hasAssertions();

    const { Wrapper } = createWrapper();

    const { result } = renderHook(
      () => useDashboardRequestItem({}, undefined),
      {
        wrapper: Wrapper,
      },
    );

    expect(result.current).toMatchObject({
      referenceId: undefined,
      mappedStatus: undefined,
      heading: 'Draft Request For Quote',
      requestForQuoteId: undefined,
    });
  });
});
