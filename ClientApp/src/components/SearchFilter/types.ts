import type { Dispatch, SetStateAction } from 'react';
import type {
  StatusEnumDto,
  PatternApprovalDashboardDto,
} from '../../api/web-api-client';

export interface Filters {
  year?: number;
  status?: StatusEnumDto;
  sortOrder?: string;
}

export interface InitialFilters {
  filterYearType: string;
  filterStatusType: string;
  filtersChanged: boolean;
}
export interface UserProfile {
  filterYearType?: string | undefined;
  filterStatusType?: string | undefined;
  filterSortOrder?: string | undefined;
  filtersChanged?: boolean | undefined;
  filterCurrentPage?: number | undefined;
  filterActiveTab?: DashboardTab | undefined;
  filterSearchText?: string | undefined;
}

export interface SearchFilterProps {
  /** Additional classes applied to the filter container. */
  containerClassName?: string;
  /** Additional classes applied to the search and filter layout. */
  className?: string;
  /** Current dashboard filters, or `undefined` when no profile is available. */
  initialFilters: UserProfile | undefined;
  /** Updates the stored filter profile after filter changes. */
  setInitialFilters: Dispatch<SetStateAction<UserProfile | undefined>>;
  /** Resets dashboard pagination when the applied filters change. */
  setCurrentPage: Dispatch<SetStateAction<number>>;
  /** Placeholder text shown in the dashboard search input. */
  placeholder?: string;
}

export interface PaSearchFilterProps {
  /** Additional classes applied to the filter container. */
  containerClassName?: string;
  /** Additional classes applied to the search and filter layout. */
  className?: string;
  /** Current pattern-approval filter state. */
  initialFilters: PatternApprovalDashboardDto;
  /** Updates the pattern-approval filter state after filter changes. */
  setInitialFilters: Dispatch<
    SetStateAction<PatternApprovalDashboardDto | undefined>
  >;
  /** Resets dashboard pagination when the applied filters change. */
  setCurrentPage: Dispatch<SetStateAction<number>>;
}

export enum DashboardTab {
  Drafts = 'drafts',
  Requests = 'requests',
  Instruments = 'instruments',
}
