import { DashboardItemStatus, ReportStatus } from './enums';

export const viewReportLinkStatus = [
  ReportStatus.Withdrawn,
  ReportStatus.NotIssued,
];

export const viewReportRecalibrationLinkStatus = [
  'Report is not issued',
  DashboardItemStatus.ReportWithdrawn,
];
