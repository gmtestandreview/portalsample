import type { Dispatch, SetStateAction } from 'react';
import type { PatternApprovalDashboardDto } from '../../../api/web-api-client';

export interface PaFilterMenuProps {
  /** Additional classes applied to the filter controls container. */
  containerClassName?: string;
  /** Additional classes applied to the filter menu layout. */
  className?: string;
  /** Resets pagination when the selected pattern-approval filters change. */
  setCurrentPage: Dispatch<SetStateAction<number>>;
  /** Current pattern-approval filter values, when available. */
  initialFilters: PatternApprovalDashboardDto | undefined;
  /** Receives the pattern-approval filter values selected by the user. */
  setInitialFilters: Dispatch<
    SetStateAction<PatternApprovalDashboardDto | undefined>
  >;
}
