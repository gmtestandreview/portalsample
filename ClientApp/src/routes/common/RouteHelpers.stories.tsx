import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';
import { HttpStatusCode } from '../../types';
import { DashBoardNotifications } from './dashboardNotifications';
import getUnexpectedErrorRoute from './errorRoutes';
import {
  getValidApplicationId,
  getValidPositiveIntegerId,
} from './routeParams';
import { FileStatus } from '../ta/types';
import {
  getFailedFileErrors,
  handleAlertScroll,
} from '../ta/supportingDocumentsHelpers';

const assertDashboardNotifications = async () => {
  const notificationMethods = [
    DashBoardNotifications.getForbiddenNotification,
    DashBoardNotifications.getConflictNotification,
    DashBoardNotifications.getNotFoundNotification,
    DashBoardNotifications.getPreconditionFailedNotification,
    DashBoardNotifications.getServiceUnavailableNotification,
    DashBoardNotifications.getUnprocessableNotification,
    DashBoardNotifications.getServerErrorNotification,
  ];

  await Promise.all(
    notificationMethods.map((getNotification) =>
      expect(getNotification().severity).toBe('Error'),
    ),
  );
  await expect(
    DashBoardNotifications.getThirdPartyAccessNotification('Example').message,
  ).toContain('Example');
  await expect(
    DashBoardNotifications.getReportFormsGeneratedNotification().severity,
  ).toBe('Information');

  const cases = [
    [
      HttpStatusCode.Conflict,
      'We are unable to process your request. Your changes have not been saved. Please contact support.',
    ],
    [
      HttpStatusCode.Gone,
      'We are unable to process your request. Your changes have not been saved. Please contact support.',
    ],
    [
      HttpStatusCode.PreconditionFailed,
      'We are unable to process your request. Your changes have not been saved. Please contact support.',
    ],
    [
      HttpStatusCode.ServiceUnavailable,
      'We are unable to process your request. Your changes have not been saved. Please contact support.',
    ],
    [
      HttpStatusCode.UnprocessableEntity,
      'We are unable to process your request. Your changes have not been saved. Please contact support.',
    ],
    [
      HttpStatusCode.Forbidden,
      'We are unable to process your request. Your changes have not been saved. Please contact support.',
    ],
    [
      HttpStatusCode.InternalServerError,
      'We are unable to process your request. Your changes have not been saved. Please contact support.',
    ],
    [
      HttpStatusCode.NotFound,
      'We are unable to process your request. Your changes have not been saved. Please contact support.',
    ],
  ] as const;

  await Promise.all(
    cases.map(([statusCode, message]) =>
      expect(
        DashBoardNotifications.getDashboardErrorNotification(statusCode)
          .message,
      ).toBe(message),
    ),
  );
};

const assertUnexpectedErrorRoutes = async () => {
  const cases = [
    [HttpStatusCode.Conflict, '/conflict'],
    [HttpStatusCode.Gone, '/no-longer-available'],
    [HttpStatusCode.PreconditionFailed, '/precondition-failed'],
    [HttpStatusCode.ServiceUnavailable, '/service-unavailable'],
    [HttpStatusCode.UnprocessableEntity, '/unprocessable'],
    [HttpStatusCode.Forbidden, '/forbidden'],
    [HttpStatusCode.InternalServerError, '/server-error'],
    [undefined, '/server-error'],
    [HttpStatusCode.NotFound, '/server-error'],
  ] as const;

  await Promise.all(
    cases.map(([status, route]) =>
      expect(getUnexpectedErrorRoute(status)).toBe(route),
    ),
  );
};

const assertFailedFileErrors = async () => {
  await expect(getFailedFileErrors(undefined)).toEqual([]);
  await expect(getFailedFileErrors({ percent: 50 })).toEqual([]);
  await expect(getFailedFileErrors({ percent: 100 })).toEqual([]);
  await expect(
    getFailedFileErrors({
      percent: 100,
      files: [
        { status: FileStatus.Completed, fileName: 'complete.pdf' },
        { status: FileStatus.Failed, fileName: 'failed.pdf' },
        { status: FileStatus.Cancelled, fileName: 'cancelled.pdf' },
        { status: FileStatus.Failed },
        { status: FileStatus.Cancelled },
      ],
    }),
  ).toEqual([
    'Error uploading failed.pdf',
    'Upload cancelled for cancelled.pdf',
    'Error uploading ',
    'Upload cancelled for ',
  ]);
};

const assertRouteParams = async () => {
  await expect(getValidApplicationId('PA-123')).toBe('PA-123');
  await expect(getValidApplicationId(undefined)).toBeNull();
  await expect(getValidApplicationId('invalid/id')).toBeNull();
  await expect(getValidPositiveIntegerId('12')).toBe(12);
  await expect(getValidPositiveIntegerId(undefined)).toBeNull();
  await expect(getValidPositiveIntegerId('0')).toBeNull();
  await expect(getValidPositiveIntegerId('9007199254740992')).toBeNull();
};

const assertAlertScroll = async () => {
  const queryDescriptor = Object.getOwnPropertyDescriptor(
    document,
    'querySelector',
  );
  try {
    Object.defineProperty(document, 'querySelector', {
      configurable: true,
      value: () => null,
    });
    handleAlertScroll();
    await new Promise((resolve) => setTimeout(resolve, 110));

    const summary = document.createElement('div');
    summary.tabIndex = -1;
    let wasScrolled = false;
    let wasFocused = false;
    summary.scrollIntoView = () => {
      wasScrolled = true;
    };
    summary.focus = () => {
      wasFocused = true;
    };
    Object.defineProperty(document, 'querySelector', {
      configurable: true,
      value: () => summary,
    });
    handleAlertScroll();
    await new Promise((resolve) => setTimeout(resolve, 110));
    await expect(wasScrolled).toBe(true);
    await expect(wasFocused).toBe(true);
  } finally {
    if (queryDescriptor) {
      Object.defineProperty(document, 'querySelector', queryDescriptor);
    }
  }
};

const meta = {
  component: () => <output>Route helper cases are checked in play.</output>,
  title: 'Routes/Common/Route helpers',
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const CoversRouteHelpers: Story = {
  play: async () => {
    await assertDashboardNotifications();
    await assertUnexpectedErrorRoutes();
    await assertFailedFileErrors();
    await assertRouteParams();
    await assertAlertScroll();
  },
};
