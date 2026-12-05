import type { Dispatch, SetStateAction } from 'react';
import type { PatternApprovalDashboardDto } from '../../../api/web-api-client';

export interface PaFilterMenuProps {
  containerClassName?: string;
  className?: string;
  setCurrentPage: Dispatch<SetStateAction<number>>;
  initialFilters: PatternApprovalDashboardDto | undefined;
  setInitialFilters: Dispatch<
    SetStateAction<PatternApprovalDashboardDto | undefined>
  >;
}
