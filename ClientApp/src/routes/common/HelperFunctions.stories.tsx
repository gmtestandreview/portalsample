import {
  DashboardClient,
  FilterMessages,
  PatternApprovalStatusEnumDto,
  State,
  StatusEnumDto,
} from '../../api/web-api-client';
import ReactGA from 'react-ga4';
import { DashboardTab } from '../../components/SearchFilter/types';
import preview from '../../../../.storybook/preview';
import { expect, fn } from 'storybook/test';
import {
  Environment,
  DashboardItemStatus,
  PaDashboardItemStatus,
  QuoteStatus,
  ReportStatus,
} from './enums';
import {
  contentLoaded,
  downloadFileFromUrl,
  formatBannerTitle,
  formatOrganisationTitle,
  formatTradingBranch,
  formatTradingBranchFromStrings,
  getEnvironment,
  getEnvironmentForHostname,
  getFileDetails,
  getFileIdFromBase64,
  getFileSize,
  getFileUrlFromBase64,
  getFormattedAddress,
  getMakeModelDetails,
  getQuotationFileDetails,
  getQuoteOfferPageNumber,
  handleReportFileError,
  handleUnexpectedError,
  isEmptyGuid,
  isValidGUID,
  mapToUserProfile,
  openInNewTab,
  openPdfPageInNewTab,
  sanitiseHtml,
  selectDashboardTab,
  sortList,
  toDashboardItemStatus,
  toDashboardTab,
  toFilterMessages,
  toPaDashboardItemStatus,
  toPatternApprovalStatusEnumDto,
  toQuoteStatus,
  toReportStatus,
  toStatusEnumDto,
  triggerDownload,
} from './helperFunctions';

const dashboardStatusCases: readonly [StatusEnumDto, DashboardItemStatus][] = [
  [StatusEnumDto.Submitted, DashboardItemStatus.QuoteSubmitted],
  [StatusEnumDto.QuoteInProgress, DashboardItemStatus.QuoteInProgress],
  [StatusEnumDto.QuoteAvailable, DashboardItemStatus.QuoteAvailable],
  [StatusEnumDto.QuoteAccepted, DashboardItemStatus.QuoteAccepted],
  [StatusEnumDto.ReportInProgress, DashboardItemStatus.ReportInProgress],
  [StatusEnumDto.ReportIssued, DashboardItemStatus.ReportIssued],
  [StatusEnumDto.QuoteExpired, DashboardItemStatus.QuoteExpired],
  [StatusEnumDto.QuoteDeclined, DashboardItemStatus.QuoteDeclined],
  [StatusEnumDto.QuoteClosed, DashboardItemStatus.QuoteClosed],
  [StatusEnumDto.ArtefactReceived, DashboardItemStatus.ArtifactReceived],
];

const quoteStatusCases: readonly [StatusEnumDto, QuoteStatus][] = [
  [StatusEnumDto.QuoteInProgress, QuoteStatus.QuoteInProgress],
  [StatusEnumDto.QuoteAvailable, QuoteStatus.QuoteAvailable],
  [StatusEnumDto.QuoteAccepted, QuoteStatus.QuoteAccepted],
  [StatusEnumDto.ReportInProgress, QuoteStatus.ReportInProgress],
  [StatusEnumDto.ReportIssued, QuoteStatus.ReportIssued],
  [StatusEnumDto.QuoteExpired, QuoteStatus.QuoteExpired],
  [StatusEnumDto.QuoteDeclined, QuoteStatus.QuoteDeclined],
  [StatusEnumDto.QuoteClosed, QuoteStatus.QuoteClosed],
  [StatusEnumDto.ArtefactReceived, QuoteStatus.ArtifactReceived],
];

const assertEnumMappings = async () => {
  await expect(toDashboardTab('instruments')).toBe(DashboardTab.Instruments);
  await expect(toStatusEnumDto(StatusEnumDto.QuoteAvailable)).toBe(
    StatusEnumDto.QuoteAvailable,
  );
  await expect(
    toPatternApprovalStatusEnumDto(PatternApprovalStatusEnumDto.Completed),
  ).toBe(PatternApprovalStatusEnumDto.Completed);
  await expect(toFilterMessages(FilterMessages.ShowNmiMessages)).toBe(
    FilterMessages.ShowNmiMessages,
  );
  await expect(toStatusEnumDto('server-status')).toBeUndefined();
  await expect(toPatternApprovalStatusEnumDto('unknown')).toBeUndefined();
  await expect(toFilterMessages('unknown')).toBeUndefined();
  await expect(toReportStatus(ReportStatus.Issued)).toBe(ReportStatus.Issued);
  await expect(toPaDashboardItemStatus('Completed')).toBe(
    PaDashboardItemStatus.PaCompleted,
  );

  await Promise.all([
    ...dashboardStatusCases.map(([apiStatus, expected]) =>
      expect(toDashboardItemStatus(apiStatus)).toBe(expected),
    ),
    ...quoteStatusCases.map(([apiStatus, expected]) =>
      expect(toQuoteStatus(apiStatus)).toBe(expected),
    ),
  ]);
  await expect(toDashboardItemStatus('unknown')).toBeUndefined();
  await expect(toQuoteStatus('unknown')).toBeUndefined();
  await expect(toDashboardItemStatus(DashboardItemStatus.QuoteAccepted)).toBe(
    DashboardItemStatus.QuoteAccepted,
  );
  await expect(toQuoteStatus(QuoteStatus.QuoteSubmitted)).toBe(
    QuoteStatus.QuoteSubmitted,
  );
};

const assertAccountTitles = async () => {
  await expect(
    formatBannerTitle({
      organisation: 'NMI',
      trading: 'Trading',
      branch: 'Branch',
    }),
  ).toBe('Trading - Branch - NMI');
  await expect(
    formatBannerTitle({ organisation: 'NMI', branch: 'Branch' }),
  ).toBe('Branch - NMI');
  await expect(
    formatBannerTitle({ organisation: 'NMI', trading: 'Trading' }),
  ).toBe('Trading - NMI');
  await expect(formatBannerTitle({ organisation: 'NMI' })).toBe('NMI');
  await expect(formatBannerTitle(undefined)).toBe('');
  await expect(formatOrganisationTitle('NMI', '', '')).toBe('NMI');
  await expect(formatOrganisationTitle('NMI', '', 'Branch')).toBe(
    'Branch - NMI',
  );
  await expect(formatOrganisationTitle(undefined, 'Trading', 'Branch')).toBe(
    'Trading - Branch',
  );
  await expect(formatOrganisationTitle('NMI', undefined, undefined)).toBe(
    'NMI',
  );
  await expect(formatOrganisationTitle(undefined, undefined, undefined)).toBe(
    '',
  );
  await expect(formatOrganisationTitle(null, 'Trading', 'Branch')).toBe('');
  await expect(
    formatTradingBranch({ organisation: 'NMI', trading: 'Trading' }),
  ).toBe('Trading');
  await expect(
    formatTradingBranch({
      organisation: 'NMI',
      trading: 'Trading',
      branch: 'Branch',
    }),
  ).toBe('Trading - Branch');
  await expect(
    formatTradingBranch({ organisation: 'NMI', branch: 'Branch' }),
  ).toBe('Branch');
  await expect(formatTradingBranch(null)).toBe('');
  await expect(formatTradingBranchFromStrings('Trading', 'Branch')).toBe(
    'Trading - Branch',
  );
  await expect(formatTradingBranchFromStrings(undefined, 'Branch')).toBe(
    'Branch',
  );
  await expect(formatTradingBranchFromStrings(null, 'Branch')).toBe('');
  await expect(formatTradingBranchFromStrings('Trading', undefined)).toBe(
    'Trading',
  );
  await expect(formatTradingBranchFromStrings(undefined, undefined)).toBe('');
};

const assertDisplayHelpers = async () => {
  await expect(getFileSize(1024)).toBe('1.00Kb');
  await expect(getFileSize(2 * 1024 * 1024)).toBe('2.00Mb');
  await expect(getQuoteOfferPageNumber(QuoteStatus.QuoteDeclined)).toBe('3');
  await expect(getQuoteOfferPageNumber(QuoteStatus.ReportIssued)).toBe('5');
  await expect(getQuoteOfferPageNumber(QuoteStatus.QuoteAccepted)).toBe('5');
  await expect(getQuoteOfferPageNumber(QuoteStatus.ArtifactReceived)).toBe('5');
  await expect(getQuoteOfferPageNumber(QuoteStatus.ReportInProgress)).toBe('5');
  await expect(getQuoteOfferPageNumber(undefined)).toBe('2');
  await expect(getEnvironment()).toBe('');
  const environmentCases = [
    ['localhost', Environment.Local],
    ['portal.dev.measurement.gov.au', Environment.Dev],
    ['portal.test.measurement.gov.au', Environment.Test],
    ['portal.preprod.measurement.gov.au', Environment.PreProd],
    ['portal.uat.measurement.gov.au', Environment.UAT],
    ['portal.measurement.gov.au', ''],
  ] as const;
  await Promise.all(
    environmentCases.map(([hostname, environment]) =>
      expect(getEnvironmentForHostname(hostname)).toBe(environment),
    ),
  );
  await expect(
    getMakeModelDetails({
      quoteRequestStatus: QuoteStatus.ReportInProgress,
      portalArtefactName: 'Portal artefact',
    }),
  ).toBe('Portal artefact');
  await expect(
    getMakeModelDetails({ quoteRequestStatus: QuoteStatus.ArtifactReceived }),
  ).toBe('');
  await expect(
    getMakeModelDetails({
      quoteRequestStatus: QuoteStatus.QuoteSubmitted,
      instrumentArtefactToBeCalibrated: 'Instrument',
    }),
  ).toBe('Instrument');
  await expect(
    getMakeModelDetails({ quoteRequestStatus: QuoteStatus.QuoteSubmitted }),
  ).toBe('');
};

const assertProfileAndAddressHelpers = async () => {
  await expect(
    mapToUserProfile({
      testingCalibrationDashboard: {
        filterActiveTab: 'Quotation',
        filterSearchText: 'NMI',
      },
    }),
  ).toMatchObject({ filterActiveTab: undefined, filterSearchText: 'NMI' });
  await expect(mapToUserProfile({}).filterActiveTab).toBeUndefined();
  await expect(
    getFormattedAddress({
      line1: '1 National Circuit',
      line2: '',
      line3: null as unknown as string,
      suburb: 'Barton',
      state: State.ACT,
      postcode: '2600',
    }),
  ).toBe('1 National Circuit,  Barton ACT 2600');
  await expect(
    getFormattedAddress({
      line1: 'Line one',
      line2: 'Line two',
      line3: 'Line three',
      suburb: 'Barton',
      state: State.ACT,
      postcode: '2600',
    }),
  ).toBe('Line one, Line two, Line three,  Barton ACT 2600');
  await expect(getFormattedAddress(undefined)).toBe('No Address Found');
  await expect(
    getFormattedAddress({
      suburb: 'Barton',
      state: null as unknown as State,
      postcode: '2600',
    }),
  ).toBe('No Address Found');
};

const assertListAndSafetyHelpers = async () => {
  const [sorted, lastValue] = sortList(
    [
      { value: 'b', displayText: 'Beta' },
      { value: 'z', displayText: 'Zed' },
      { value: 'a', displayText: 'Alpha' },
    ],
    'Ze',
    'displayText',
  );
  await expect(sorted.map((item) => item.displayText)).toEqual([
    'Alpha',
    'Beta',
    'Zed',
  ]);
  await expect(lastValue).toBe('z');
  const [sortedLookups, lastLookupId] = sortList(
    [
      { id: '2', name: 'Beta' },
      { id: '1', name: 'Alpha' },
    ],
    'Al',
    'name',
  );
  await expect(sortedLookups.map((item) => item.name)).toEqual([
    'Beta',
    'Alpha',
  ]);
  await expect(lastLookupId).toBe('1');
  await expect(sortList([], 'anything', 'name')).toEqual([[], '']);
  await expect(
    sortList<{ name: string }>(undefined, 'anything', 'name'),
  ).toEqual([undefined, '']);
  await expect(
    sortList([{ value: 'x', displayText: 'Other' }], 'missing', 'displayText'),
  ).toEqual([[{ value: 'x', displayText: 'Other' }], '']);
  await expect(
    sortList([{ id: 'x', name: 'Other' }], 'missing', 'name'),
  ).toEqual([[{ id: 'x', name: 'Other' }], '']);
  await expect(isEmptyGuid(undefined)).toBe(true);
  await expect(isEmptyGuid('00000000-0000-0000-0000-000000000000')).toBe(true);
  await expect(isEmptyGuid('8fbbf0f8-a931-48c3-951b-944c9a08b6ef')).toBe(false);
  await expect(isValidGUID('8fbbf0f8-a931-48c3-951b-944c9a08b6ef')).toBe(true);
  await expect(isValidGUID('not-a-guid')).toBe(false);
  await expect(sanitiseHtml('<img src="x" onerror="alert(1)">')).toBe(
    '<img src="x">',
  );
};

const assertFileHelpers = async () => {
  const objectUrl = getFileUrlFromBase64('Zm9v');
  const fileId = getFileIdFromBase64('Zm9v');
  const click = fn();
  const clickDescriptor = Object.getOwnPropertyDescriptor(
    HTMLElement.prototype,
    'click',
  );
  if (!clickDescriptor) {
    throw new Error('The anchor click method is unavailable.');
  }
  HTMLElement.prototype.click = click;

  try {
    triggerDownload(objectUrl, 'quote.pdf');
  } finally {
    Object.defineProperty(HTMLElement.prototype, 'click', clickDescriptor);
    URL.revokeObjectURL(objectUrl);
    URL.revokeObjectURL(fileId);
  }

  await expect(objectUrl.startsWith('blob:')).toBe(true);
  await expect(fileId.startsWith('blob:')).toBe(true);
  await expect(click).toHaveBeenCalledTimes(1);
};

const assertDownloadFallbacks = async () => {
  const request = { quoteRequestStatus: QuoteStatus.QuoteSubmitted };
  await expect(
    await getFileDetails('test-token', request, false),
  ).toBeUndefined();
  await expect(
    await getQuotationFileDetails('test-token', request, false),
  ).toBeUndefined();
};

const assertNetworkDownloadBranches = async () => {
  const originalDescriptors = new Map(
    [
      'setAuthToken',
      'getQuoteRequestAcceptedPDFByID',
      'getQuoteRequestRejectedPDFByID',
      'getQuoteOfferPDFByQuoteID',
      'getQuoteReportPDFByID',
    ].map((name) => [
      name,
      Object.getOwnPropertyDescriptor(DashboardClient.prototype, name),
    ]),
  );
  const calls = new Map<string, ReturnType<typeof fn>>();
  for (const name of originalDescriptors.keys()) {
    const mock = fn(() => Promise.resolve(undefined));
    calls.set(name, mock);
    Object.defineProperty(DashboardClient.prototype, name, {
      configurable: true,
      value: mock,
    });
  }

  try {
    const request = {
      crmQuoteRequestId: 'request-id',
      crmQuoteId: 'quote-id',
    };
    await Promise.all(
      [
        QuoteStatus.QuoteAccepted,
        QuoteStatus.ArtifactReceived,
        QuoteStatus.ReportInProgress,
      ].map((quoteRequestStatus) =>
        getFileDetails('token', { ...request, quoteRequestStatus }, true),
      ),
    );
    await getFileDetails(
      'token',
      { ...request, quoteRequestStatus: QuoteStatus.QuoteDeclined },
      false,
    );
    await Promise.all(
      [QuoteStatus.QuoteAvailable, QuoteStatus.QuoteClosed].map(
        (quoteRequestStatus) =>
          getFileDetails('token', { ...request, quoteRequestStatus }, false),
      ),
    );
    await getFileDetails(
      'token',
      { ...request, quoteRequestStatus: QuoteStatus.ReportIssued },
      false,
      true,
    );
    await getFileDetails(
      'token',
      { ...request, quoteRequestStatus: QuoteStatus.ReportIssued },
      true,
      false,
    );

    await Promise.all(
      [
        QuoteStatus.QuoteAccepted,
        QuoteStatus.ArtifactReceived,
        QuoteStatus.ReportIssued,
        QuoteStatus.ReportInProgress,
        QuoteStatus.ReportWithdrawn,
        QuoteStatus.QuoteDeclined,
        QuoteStatus.QuoteAvailable,
        QuoteStatus.QuoteClosed,
      ].map((quoteRequestStatus) =>
        getQuotationFileDetails(
          'token',
          { ...request, quoteRequestStatus },
          true,
        ),
      ),
    );
    await expect(
      calls.get('getQuoteRequestAcceptedPDFByID'),
    ).toHaveBeenCalled();
    await expect(
      calls.get('getQuoteRequestRejectedPDFByID'),
    ).toHaveBeenCalled();
    await expect(calls.get('getQuoteOfferPDFByQuoteID')).toHaveBeenCalled();
    await expect(calls.get('getQuoteReportPDFByID')).toHaveBeenCalled();
  } finally {
    for (const [name, descriptor] of originalDescriptors) {
      if (descriptor) {
        Object.defineProperty(DashboardClient.prototype, name, descriptor);
      } else {
        Reflect.deleteProperty(DashboardClient.prototype, name);
      }
    }
  }
};

const assertWindowAndAnalyticsHelpers = async () => {
  const openDescriptor = Object.getOwnPropertyDescriptor(window, 'open');
  const opened = fn(() => null);
  Object.defineProperty(window, 'open', { configurable: true, value: opened });

  try {
    openInNewTab('/report.pdf');
    openPdfPageInNewTab('/report.pdf', '2 3');
    downloadFileFromUrl('/download.pdf', undefined, [], 'download.pdf');
    await expect(opened).toHaveBeenCalledTimes(3);
    await expect(opened).toHaveBeenCalledWith(
      '/report.pdf#page=2%203',
      '_blank',
      'noopener,noreferrer',
    );
  } finally {
    if (openDescriptor) {
      Object.defineProperty(window, 'open', openDescriptor);
    } else {
      Reflect.deleteProperty(window, 'open');
    }
  }

  const appendedField = document.createElement('span');
  appendedField.dataset['pii'] = 'account';
  document.body.append(appendedField);
  const queryDescriptor = Object.getOwnPropertyDescriptor(
    document,
    'querySelectorAll',
  );
  Object.defineProperty(document, 'querySelectorAll', {
    configurable: true,
    value: () => [appendedField, { dataset: {} }],
  });
  const sendDescriptor = Object.getOwnPropertyDescriptor(ReactGA, 'send');
  const send = fn();
  Object.defineProperty(ReactGA, 'send', { configurable: true, value: send });
  try {
    contentLoaded(true);
    contentLoaded(false);
    await expect(send).toHaveBeenCalledTimes(5);
  } finally {
    appendedField.remove();
    if (queryDescriptor) {
      Object.defineProperty(document, 'querySelectorAll', queryDescriptor);
    } else {
      Reflect.deleteProperty(document, 'querySelectorAll');
    }
    if (sendDescriptor) {
      Object.defineProperty(ReactGA, 'send', sendDescriptor);
    } else {
      Reflect.deleteProperty(ReactGA, 'send');
    }
  }
};

const assertErrorHandlers = async () => {
  handleReportFileError();
  handleUnexpectedError({ status: 403 });
  handleUnexpectedError({ status: 418 });
  await new Promise((resolve) => setTimeout(resolve, 110));
};

const HelperHarness = () => <p>Shared route helper examples</p>;
const meta = preview.meta({ component: HelperHarness });

export const ExercisesSharedHelpers = meta.story({
  play: async ({ canvas }) => {
    await expect(
      canvas.getByText('Shared route helper examples'),
    ).toBeVisible();
    await assertEnumMappings();
    await assertAccountTitles();
    await assertDisplayHelpers();
    await assertProfileAndAddressHelpers();
    await assertListAndSafetyHelpers();
    await assertFileHelpers();
    await assertDownloadFallbacks();
    await assertNetworkDownloadBranches();
    await assertWindowAndAnalyticsHelpers();
    await assertErrorHandlers();
    const onSelectTab = fn();
    selectDashboardTab('instruments', onSelectTab);
    selectDashboardTab(null, onSelectTab);
    await expect(onSelectTab).toHaveBeenCalledTimes(1);
    await expect(onSelectTab).toHaveBeenCalledWith(DashboardTab.Instruments);
  },
});
