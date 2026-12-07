import type {
  DashboardItemStatus,
  PaDashboardItemStatus,
  QuoteStatus,
  ReportStatus,
} from '../../routes/common/enums';
import {
  DashboardItemStatus as DashboardItemStatusValue,
  PaDashboardItemStatus as PaDashboardItemStatusValue,
} from '../../routes/common/enums';
import type { ReactNode } from 'react';

type StatusTone = 'success' | 'warning' | 'neutral';

export interface StatusPillProps {
  /** Workflow status whose label and semantic colour are displayed. Unknown strings use the informational treatment. */
  status:
    | DashboardItemStatus
    | QuoteStatus
    | PaDashboardItemStatus
    | ReportStatus
    | string;
  /** Optional display copy for surfaces with a more specific status label. */
  label?: ReactNode;
  /** Optional CSS classes applied to the rendered badge. */
  className?: string;
}

interface PillProps {
  readonly background: string;
  readonly text: string;
  readonly label: string;
  readonly tone: StatusTone;
}

const pillPropsByStatus = new Map<string, PillProps>([
  [
    'Withdrawn',
    {
      background: 'bg-secondary',
      text: 'text-light',
      label: DashboardItemStatusValue.ReportWithdrawn,
      tone: 'neutral',
    },
  ],
  ...['Quote offer is accepted', 'Quote - Accepted'].map(
    (status) =>
      [
        status,
        {
          background: 'bg-success-dark',
          text: 'text-light',
          label: DashboardItemStatusValue.QuoteAccepted,
          tone: 'success',
        },
      ] as [string, PillProps],
  ),
  ...['Report is available', 'Report - Issued', 'Issued'].map(
    (status) =>
      [
        status,
        {
          background: 'bg-success-dark',
          text: 'text-light',
          label: DashboardItemStatusValue.ReportIssued,
          tone: 'success',
        },
      ] as [string, PillProps],
  ),
  ...['Report is in-progress', 'Report - In progress'].map(
    (status) =>
      [
        status,
        {
          background: 'bg-success-dark',
          text: 'text-light',
          label: DashboardItemStatusValue.ReportInProgress,
          tone: 'success',
        },
      ] as [string, PillProps],
  ),
  ...['Instrument/Artefact received', 'Artefact - Received'].map(
    (status) =>
      [
        status,
        {
          background: 'bg-success-dark',
          text: 'text-light',
          label: DashboardItemStatusValue.ArtifactReceived,
          tone: 'success',
        },
      ] as [string, PillProps],
  ),
  [
    'Quote request drafted',
    {
      background: 'bg-light',
      text: 'text-dark',
      label: DashboardItemStatusValue.QuoteDrafted,
      tone: 'neutral',
    },
  ],
  ...['Quote offer is available', 'Quote - Available'].map(
    (status) =>
      [
        status,
        {
          background: 'bg-info',
          text: 'text-light',
          label: DashboardItemStatusValue.QuoteAvailable,
          tone: 'neutral',
        },
      ] as [string, PillProps],
  ),
  ...['Quote offer declined', 'Quote - Declined'].map(
    (status) =>
      [
        status,
        {
          background: 'bg-danger',
          text: 'text-light',
          label: DashboardItemStatusValue.QuoteDeclined,
          tone: 'warning',
        },
      ] as [string, PillProps],
  ),
  ...['Quote offer expired', 'Quote - Expired'].map(
    (status) =>
      [
        status,
        {
          background: 'bg-danger-light',
          text: 'text-dark',
          label: DashboardItemStatusValue.QuoteExpired,
          tone: 'warning',
        },
      ] as [string, PillProps],
  ),
  [
    'Quote - Closed',
    {
      background: 'bg-dark-gray',
      text: 'text-light',
      label: 'Quote closed',
      tone: 'neutral',
    },
  ],
  ...['Quote request submitted', 'Submitted'].map(
    (status) =>
      [
        status,
        {
          background: 'bg-info',
          text: 'text-light',
          label: DashboardItemStatusValue.QuoteSubmitted,
          tone: 'neutral',
        },
      ] as [string, PillProps],
  ),
  ...['Report is withdrawn', 'Report - Withdrawn'].map(
    (status) =>
      [
        status,
        {
          background: 'bg-success-dark',
          text: 'text-light',
          label: DashboardItemStatusValue.ReportWithdrawn,
          tone: 'success',
        },
      ] as [string, PillProps],
  ),
  [
    'Draft',
    {
      background: 'bg-light',
      text: 'text-dark',
      label: PaDashboardItemStatusValue.PaDraft,
      tone: 'neutral',
    },
  ],
]);

const getPillProps = (status: string): PillProps =>
  pillPropsByStatus.get(status) ?? {
    background: 'bg-info',
    text: 'text-light',
    label: status,
    tone: 'neutral',
  };

/**
 * Presents a compact, colour-coded label for request, quote, report, and
 * pattern-approval workflow states.
 */
const StatusPill = ({
  status,
  label,
  className,
}: Readonly<StatusPillProps>) => {
  const pillProps = getPillProps(status);
  const classes = [
    'badge',
    'rounded-pill',
    pillProps.background,
    pillProps.text,
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <span className={classes} data-tone={pillProps.tone}>
      {label ?? pillProps.label}
    </span>
  );
};

export default StatusPill;
