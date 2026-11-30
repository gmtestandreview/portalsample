import { viewReportLinkStatus, viewReportRecalibrationLinkStatus } from '../routes/common/statusPermissions';

export const showReportLink = (
  status: (typeof viewReportLinkStatus)[number] | undefined,
) => {
  return status ? !viewReportLinkStatus.includes(status) : false;
};

export const showReportRecalibrationLink = (
  status: (typeof viewReportRecalibrationLinkStatus)[number] | undefined,
) => {
  return status
    ? !viewReportRecalibrationLinkStatus.includes(status)
    : false;
};
