import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import RequestItem from '@/components/RequestList/requestItem';
import InstrumentItem from '@/components/RequestList/instrumentItem';
import { ModalDispatchCtx } from '@/components/modals/ModalContext';
import {
  baseRequest as reportIssuedRequest,
  createModalDispatch,
  instrumentRequest,
} from '../helpers/requestListFixtures';

vi.mock(import('@/analytics/GoogleAnalytics'), async () =>
  (await import('../helpers/commonModuleMocks')).googleAnalyticsModule(),
);

const modalDispatch = createModalDispatch();

const renderDashboardItem = (children: React.ReactNode) =>
  render(
    <MemoryRouter>
      <ModalDispatchCtx.Provider value={modalDispatch}>
        <ul>{children}</ul>
      </ModalDispatchCtx.Provider>
    </MemoryRouter>,
  );

const expectRecalibrationAccessibility = (container: HTMLElement) => {
  const recalibrationLink = screen.getByRole('link', {
    name: 'Request recalibration',
  });

  expect(recalibrationLink).toHaveAttribute(
    'href',
    '/request-for-quote-copy/RFQ-2023-009012',
  );
  expect(recalibrationLink).not.toHaveAttribute('role', 'button');

  expect(container.querySelector('#RefId-RFQ-2023-009012')).not.toHaveAttribute(
    'tabindex',
  );
  expect(container.querySelectorAll('.tab-pane[tabindex="0"]')).toHaveLength(0);
  expect(
    container.querySelectorAll(
      '[aria-hidden="true"] a, [aria-hidden="true"] button',
    ),
  ).toHaveLength(0);
};

describe('requestList accessibility', () => {
  it('keeps RequestItem recalibration actions as native links and avoids extra card/panel tab stops', () => {
    expect.hasAssertions();

    const { container } = renderDashboardItem(
      <RequestItem request={reportIssuedRequest} />,
    );

    expectRecalibrationAccessibility(container);
  });

  it('keeps InstrumentItem recalibration actions as native links and avoids extra card/panel tab stops', () => {
    expect.hasAssertions();

    const { container } = renderDashboardItem(
      <InstrumentItem request={instrumentRequest} />,
    );

    expectRecalibrationAccessibility(container);
  });
});
