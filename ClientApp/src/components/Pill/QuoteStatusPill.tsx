import StatusPill from './StatusPill';
import {
  QuoteStatus as QuoteStatusValue,
  type DashboardItemStatus,
  type QuoteStatus,
} from '../../routes/common/enums';
import { toQuoteStatus } from '../../routes/common/helperFunctions';

export interface StatusPillProps {
  /** Request or quote workflow status mapped to a label and semantic colour. */
  status: DashboardItemStatus | QuoteStatus | string;
}

/**
 * Show the status pill according to the status of the requestitem
 * @param props StatusPillProps
 * @returns jsx
 */
const QuoteStatusPill = ({ status }: Readonly<StatusPillProps>) => {
  const quoteStatus = toQuoteStatus(status) ?? status;
  const label = quoteStatusLabels.get(quoteStatus) ?? status;

  return <StatusPill status={quoteStatus} label={label} />;
};

const quoteStatusLabels = new Map<string, string>([
  [QuoteStatusValue.ReportInProgress, 'Quotation accepted'],
  [QuoteStatusValue.ReportIssued, 'Quotation accepted'],
  [QuoteStatusValue.ReportWithdrawn, 'Quotation accepted'],
  [QuoteStatusValue.ArtifactReceived, 'Quotation accepted'],
  [QuoteStatusValue.QuoteAccepted, 'Quotation accepted'],
  [QuoteStatusValue.QuoteDeclined, 'Quotation declined'],
  [QuoteStatusValue.QuoteExpired, 'Quotation expired'],
  [QuoteStatusValue.QuoteClosed, 'Quotation closed'],
]);

export default QuoteStatusPill;
