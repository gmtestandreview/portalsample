import preview from '../../../../.storybook/preview';
import { expect, fn, screen } from 'storybook/test';
import type { ComponentType } from 'react';
import {
  AccountStateCtx,
  AccountDispatchCtx,
} from '../../authentication/accountContext';
import type { AccountContextState } from '../../authentication/accountContext';
import RequestItem from './requestItem';
import { DashboardItemStatus } from '../../routes/common/enums';
import type { DashboardItemDto } from '../../api/web-api-client';
import { omitUndefined } from '../../utils/omitUndefined';
import {
  formattedDate,
  resolveRequestHeading,
  useDashboardItemControls,
} from './requestListUtils';

const noop = fn();

const mockAccountContext: AccountContextState = {
  isLoading: false,
  details: {
    organisation: 'Storybook Organisation',
    trading: 'Storybook Trading Pty Ltd',
    branch: 'Main Branch',
    homeAccountId: 'mock-home-account-id',
    givenName: 'Test',
    familyName: 'User',
    email: 'test@example.com',
    abn: '12345678901',
    userAcceptedTermsOfUse: true,
    accountCreationCompleted: true,
    accountContactCompleted: true,
    currentTermsVersion: '1',
    defaultOrganisationId: 1,
    organisationIsCompleted: true,
    isDefaultOrganisation: true,
    showBranchSelector: false,
  },
  setAgree: noop,
  setCompleted: noop,
  setContactCompleted: noop,
  setDefaultOrganisationId: noop,
  setTargetOrganisation: noop,
  setOrganisationAndBranch: noop,
  setShowBranchSelector: noop,
  setShowRFQSelectModal: noop,
  setUserProfile: () => Promise.resolve(true),
};

const draftRequest: DashboardItemDto = {
  referenceId: 'RFQ-2024-001234',
  status: DashboardItemStatus.QuoteDrafted,
  requestedFor: 'Storybook Organisation',
  lastUpdated: new Date('2024-03-15'),
  requestForQuote: {
    id: 1,
    manufacturer: 'Fluke',
    model: '87V',
    serialNumber: 'SN123456',
    measurementCategory: 'Electrical',
    artefactType: 'Multimeter',
    requestSubmitted: new Date('2024-03-15'),
    contactDetails: {
      firstName: 'Test',
      lastName: 'User',
      email: 'test@example.com',
      businessPhone: '02 1234 5678',
    },
    hideFromDashboard: false,
  },
};

const quoteAvailableRequest: DashboardItemDto = {
  referenceId: 'RFQ-2024-000892',
  status: DashboardItemStatus.QuoteAvailable,
  requestedFor: 'Storybook Organisation',
  lastUpdated: new Date('2024-02-20'),
  requestForQuote: {
    id: 2,
    manufacturer: 'Keysight',
    model: 'U1242C',
    serialNumber: 'MY12345678',
    measurementCategory: 'Electrical',
    artefactType: 'Handheld Multimeter',
    requestSubmitted: new Date('2024-01-10'),
    contactDetails: {
      firstName: 'Test',
      lastName: 'User',
      email: 'test@example.com',
      businessPhone: '02 1234 5678',
    },
    hideFromDashboard: false,
  },
  quote: {
    quotationId: 'Q-2024-000456',
    artefactName: 'Keysight U1242C Handheld Multimeter',
    dateRequired: new Date('2024-03-01'),
    offerDate: new Date('2024-02-20'),
    validUntil: new Date('2024-04-20'),
    nmiContactDetails: {
      firstName: 'NMI',
      lastName: 'Officer',
      email: 'nmi@industry.gov.au',
      businessPhone: '02 6213 6800',
    },
  },
};

const reportIssuedRequest: DashboardItemDto = {
  referenceId: 'RFQ-2023-009012',
  status: DashboardItemStatus.ReportIssued,
  requestedFor: 'Storybook Organisation',
  lastUpdated: new Date('2023-11-28'),
  requestForQuote: {
    id: 3,
    manufacturer: 'Mettler Toledo',
    model: 'XPE205',
    serialNumber: 'B123456789',
    measurementCategory: 'Mass',
    artefactType: 'Analytical Balance',
    requestSubmitted: new Date('2023-09-01'),
    contactDetails: {
      firstName: 'Test',
      lastName: 'User',
      email: 'test@example.com',
      businessPhone: '02 1234 5678',
    },
    hideFromDashboard: false,
  },
  quote: {
    quotationId: 'Q-2023-007777',
    artefactName: 'Mettler Toledo XPE205 Analytical Balance',
    dateRequired: new Date('2023-09-15'),
    offerDate: new Date('2023-09-10'),
    validUntil: new Date('2023-11-10'),
    nmiContactDetails: {
      firstName: 'NMI',
      lastName: 'Officer',
      email: 'nmi@industry.gov.au',
      businessPhone: '02 6213 6800',
    },
  },
  report: {
    reportId: 'NMI/T/C/12345',
    invoiceNumber: 'INV-2023-009012',
    dateRequired: new Date('2023-09-15'),
    dateReceived: new Date('2023-09-16'),
    dateIssued: new Date('2023-11-25'),
    targetReportDate: new Date('2023-11-28'),
    returnMethod: 'Courier',
    dateDispatched: new Date('2023-11-28'),
    carrier: 'TNT',
    consignmentNote: 'CON123456789',
  },
};

const clonedRequest: DashboardItemDto = {
  ...draftRequest,
  referenceId: 'RFQ-2024-000010',
  status: DashboardItemStatus.QuoteAccepted,
  sourceReferenceId: 'RFQ-2023-000009',
  quote: quoteAvailableRequest.quote,
  report: undefined,
  requestForQuote: {
    ...draftRequest.requestForQuote,
    clonedReferenceIds: ['RFQ-2023-000009', 'RFQ-2023-000008'],
    isClone: true,
    isClonedFromRef: 'RFQ-2023-000009',
  },
};

const withdrawnReportRequest: DashboardItemDto = {
  ...reportIssuedRequest,
  referenceId: 'RFQ-2023-009013',
  status: DashboardItemStatus.ReportWithdrawn,
};

const reportWithoutQuote: DashboardItemDto = {
  ...reportIssuedRequest,
  quote: undefined,
};
const withdrawnReportWithoutQuote: DashboardItemDto = {
  ...withdrawnReportRequest,
  quote: undefined,
};
const reportWithoutId: DashboardItemDto = {
  ...reportIssuedRequest,
  report: { ...reportIssuedRequest.report, reportId: undefined },
};
const unknownStatusRequest: DashboardItemDto = {
  ...draftRequest,
  status: undefined,
  requestForQuote: undefined,
};

const mockStateValue = {
  ...omitUndefined({ isLoading: mockAccountContext.isLoading }),
  details: mockAccountContext.details,
};
const mockDispatchValue = {
  setAgree: mockAccountContext.setAgree,
  setCompleted: mockAccountContext.setCompleted,
  setContactCompleted: mockAccountContext.setContactCompleted,
  setDefaultOrganisationId: mockAccountContext.setDefaultOrganisationId,
  setTargetOrganisation: mockAccountContext.setTargetOrganisation,
  setOrganisationAndBranch: mockAccountContext.setOrganisationAndBranch,
  setShowBranchSelector: mockAccountContext.setShowBranchSelector,
  setShowRFQSelectModal: mockAccountContext.setShowRFQSelectModal,
  setUserProfile: mockAccountContext.setUserProfile,
};

const RequestListUtilityHarness = () => {
  const missingReference = useDashboardItemControls(undefined);
  const validReference = useDashboardItemControls('RFQ-2024-001234');

  return (
    <>
      <a href='/delete' onClick={missingReference.onDelete()}>
        Delete without reference
      </a>
      <button type='button' onClick={validReference.onShowRFQDeleteModalClick}>
        Delete with reference
      </button>
    </>
  );
};

const DashboardDecorator = (Story: ComponentType) => (
  <AccountStateCtx.Provider value={mockStateValue}>
    <AccountDispatchCtx.Provider value={mockDispatchValue}>
      <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
        <Story />
      </ul>
    </AccountDispatchCtx.Provider>
  </AccountStateCtx.Provider>
);

const meta = preview.meta({
  title: 'Dashboard/RequestItem',
  component: RequestItem,
  parameters: {
    layout: 'padded',
  },
  decorators: [DashboardDecorator],
});

export const ExercisesRequestListHelpers = meta.story({
  render: () => <RequestListUtilityHarness />,
  play: async ({ canvas, userEvent }) => {
    await expect(formattedDate(undefined)).toBe('');
    await expect(formattedDate(new Date('2024-04-01'))).toBeTruthy();
    await expect(resolveRequestHeading(undefined, undefined, undefined)).toBe(
      'Draft Request For Quote',
    );
    await expect(
      resolveRequestHeading(undefined, { manufacturer: 'Fluke' }, undefined),
    ).toBe('Fluke ');
    await expect(
      resolveRequestHeading(
        DashboardItemStatus.ReportIssued,
        undefined,
        'Report',
      ),
    ).toBe('Report');

    const deleteLink = canvas.getByRole('link', {
      name: 'Delete without reference',
    });
    await userEvent.click(deleteLink);
    await expect(window.location.pathname).not.toBe('/delete');
    await userEvent.click(
      canvas.getByRole('button', { name: 'Delete with reference' }),
    );
  },
});

export const DraftRequest = meta.story({
  args: {
    request: draftRequest,
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Actions' }));
    await userEvent.click(
      await screen.findByRole('menuitem', { name: 'Edit request' }),
    );
  },
});

export const QuoteAvailable = meta.story({
  args: {
    request: quoteAvailableRequest,
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Actions' }));
    await userEvent.click(
      await screen.findByRole('menuitem', {
        name: 'View/accept quotation',
      }),
    );
  },
});

export const ReportIssued = meta.story({
  args: {
    request: reportIssuedRequest,
  },
  play: async ({ canvas, userEvent }) => {
    const openActions = () =>
      userEvent.click(canvas.getByRole('button', { name: 'Actions' }));

    await openActions();
    await userEvent.click(
      await screen.findByRole('menuitem', { name: 'View report' }),
    );
    await openActions();
    await userEvent.click(
      await screen.findByRole('menuitem', { name: 'View quotation' }),
    );
    await openActions();
    await userEvent.click(
      await screen.findByRole('menuitem', { name: 'View request' }),
    );
    await openActions();
    await userEvent.click(
      await screen.findByRole('menuitem', { name: 'Request recalibration' }),
    );
    await userEvent.click(canvas.getByRole('tab', { name: 'Report' }));
    await userEvent.click(canvas.getByRole('button', { name: 'View report' }));
  },
});

export const AllRequestStates = meta.story({
  args: { request: draftRequest },
  render: () => (
    <>
      <RequestItem request={draftRequest} />
      <RequestItem request={quoteAvailableRequest} />
      <RequestItem request={reportIssuedRequest} />
    </>
  ),
  play: async ({ canvas, userEvent }) => {
    const [requestTab] = canvas.getAllByRole('tab', { name: 'Request' });
    if (!requestTab) throw new Error('The request tab was not rendered.');
    await userEvent.click(requestTab);
    const [quotationTab] = canvas.getAllByRole('tab', { name: 'Quotation' });
    if (!quotationTab) {
      throw new Error('The quotation tab was not rendered.');
    }
    await userEvent.click(quotationTab);
    const [viewQuotationButton] = canvas.getAllByRole('button', {
      name: 'View quotation',
    });
    if (!viewQuotationButton) {
      throw new Error('The view quotation button was not rendered.');
    }
    await userEvent.click(viewQuotationButton);
    await expect(
      (await canvas.findAllByText('Quotation ID:'))[0],
    ).toBeVisible();
    await userEvent.click(canvas.getByRole('tab', { name: 'Report' }));
    await expect(canvas.getByText('Report ID:')).toBeVisible();
    await userEvent.click(canvas.getByRole('button', { name: 'View report' }));

    const [draftActions] = canvas.getAllByRole('button', { name: 'Actions' });
    if (!draftActions) {
      throw new Error('The draft request actions button was not rendered.');
    }
    await userEvent.click(draftActions);
    await expect(
      screen.getByRole('menuitem', { name: 'Delete request' }),
    ).toBeVisible();
    await userEvent.click(
      screen.getByRole('menuitem', { name: 'Delete request' }),
    );
  },
});

export const ClonedRequest = meta.story({
  args: { request: clonedRequest },
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole('heading', { name: /Keysight U1242C/i }),
    ).toBeVisible();
    await expect(
      canvas.getByLabelText(/copied from previous Ref ID/i),
    ).toBeInTheDocument();
  },
});

export const WithdrawnReport = meta.story({
  args: { request: withdrawnReportRequest },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Actions' }));
    await userEvent.click(
      await screen.findByRole('menuitem', { name: 'Request recalibration' }),
    );
    await userEvent.click(canvas.getByRole('button', { name: 'Actions' }));
    await userEvent.click(
      await screen.findByRole('menuitem', { name: 'View quotation' }),
    );
    await userEvent.click(canvas.getByRole('tab', { name: 'Report' }));
    await expect(canvas.getByText('Report ID:')).toBeVisible();
    await expect(
      canvas.getByRole('link', { name: 'Request recalibration' }),
    ).toBeVisible();
  },
});

export const HiddenRequest = meta.story({
  args: {
    request: {
      ...draftRequest,
      requestForQuote: {
        ...draftRequest.requestForQuote,
        hideFromDashboard: true,
      },
    },
  },
  play: async ({ canvas }) => {
    await expect(
      canvas.queryByRole('heading', { name: 'Fluke 87V' }),
    ).not.toBeInTheDocument();
  },
});

export const MissingOptionalReportData = meta.story({
  args: { request: reportWithoutQuote },
  render: () => (
    <>
      <RequestItem request={reportWithoutQuote} />
      <RequestItem request={withdrawnReportWithoutQuote} />
      <RequestItem request={reportWithoutId} />
      <RequestItem request={unknownStatusRequest} />
    </>
  ),
  play: async ({ canvas, userEvent }) => {
    await expect(
      canvas.getAllByRole('heading', { name: 'Draft request for Quote' }),
    ).toHaveLength(2);
    await expect(canvas.getByText('Unknown status')).toBeVisible();

    const [reportTab] = canvas.getAllByRole('tab', { name: 'Report' });
    if (!reportTab) throw new Error('The report tab was not rendered.');
    await userEvent.click(reportTab);
    await expect(canvas.getAllByText('Report ID:')).toHaveLength(3);

    const [actions] = canvas.getAllByRole('button', { name: 'Actions' });
    if (!actions) throw new Error('The request actions were not rendered.');
    await userEvent.click(actions);
    await expect(
      canvas.queryByRole('menuitem', { name: 'View report' }),
    ).not.toBeInTheDocument();
    await expect(
      canvas.queryByRole('menuitem', { name: 'View quotation' }),
    ).not.toBeInTheDocument();
  },
});

export const MissingReferenceId = meta.story({
  args: {
    request: {
      ...draftRequest,
      referenceId: undefined,
    },
  },
  play: async ({ canvas }) => {
    await expect(canvas.queryByRole('article')).not.toBeInTheDocument();
  },
});
