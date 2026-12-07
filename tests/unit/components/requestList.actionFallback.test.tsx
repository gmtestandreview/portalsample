import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router';
import type { DashboardItemDto } from '@/api/web-api-client';
import InstrumentItem from '@/components/RequestList/instrumentItem';
import RequestItem from '@/components/RequestList/requestItem';
import { ModalDispatchCtx } from '@/components/modals/ModalContext';
import { DashboardItemStatus } from '@/routes/common/enums';
import { createModalDispatch } from '../helpers/requestListFixtures';

const modalDispatch = createModalDispatch();

const request: DashboardItemDto = {
  referenceId: 'RFQ-FALLBACK',
  status: DashboardItemStatus.QuoteDrafted,
  requestedFor: 'Fallback Organisation',
  requestForQuote: {
    manufacturer: 'NMI',
    model: 'Reference',
    hideFromDashboard: false,
  },
};

const renderItem = (item: React.ReactNode) =>
  render(
    <MemoryRouter>
      <ModalDispatchCtx.Provider value={modalDispatch}>
        <ul>{item}</ul>
      </ModalDispatchCtx.Provider>
    </MemoryRouter>,
  );

const resetRequestListMocks = () => {
  vi.clearAllMocks();
};

describe('request list delete actions', () => {
  it.each([
    ['RequestItem', <RequestItem key='request-item' request={request} />],
    [
      'InstrumentItem',
      <InstrumentItem key='instrument-item' request={request} />,
    ],
  ])(
    'opens the delete modal from %s when the delete action is selected',
    async (_name, item) => {
      expect.hasAssertions();

      resetRequestListMocks();

      const user = userEvent.setup();
      renderItem(item);

      await user.click(screen.getByRole('button', { name: 'Actions' }));
      await user.click(
        screen.getByRole('menuitem', { name: 'Delete request' }),
      );

      expect(modalDispatch.setShowRFQDeleteModal).toHaveBeenCalledWith(
        true,
        'RFQ-FALLBACK',
      );
    },
  );
});
