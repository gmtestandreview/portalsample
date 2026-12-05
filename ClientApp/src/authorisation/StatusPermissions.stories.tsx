import preview from '../../../.storybook/preview';
import { expect } from 'storybook/test';
import {
  showReportLink,
  showReportRecalibrationLink,
} from './statusPermissions';
import { DashboardItemStatus, ReportStatus } from '../routes/common/enums';

const meta = preview.meta({
  component: () => (
    <output>Report link permission cases are checked in play.</output>
  ),
});

export const CoversReportLinkPermissions = meta.story({
  play: async () => {
    await expect(showReportLink(undefined)).toBe(false);
    await expect(showReportLink(ReportStatus.Withdrawn)).toBe(false);
    await expect(showReportLink(ReportStatus.Issued)).toBe(true);

    await expect(showReportRecalibrationLink(undefined)).toBe(false);
    await expect(showReportRecalibrationLink('Report is not issued')).toBe(
      false,
    );
    await expect(
      showReportRecalibrationLink(DashboardItemStatus.ReportInProgress),
    ).toBe(true);
  },
});
