import { defaultFilter } from '../../routes/common/constants';

export interface FilterMenuState<Tab extends string = string> {
  filterActiveTab?: Tab | undefined;
  filterYearType?: string | undefined;
  filterStatusType?: string | undefined;
  filterSortOrder?: string | undefined;
  filtersChanged?: boolean | undefined;
  filterSearchText?: string | undefined;
}

export interface FilterProfile<
  Tab extends string,
> extends FilterMenuState<Tab> {
  filterCurrentPage: number;
}

export type FilterFormValues = Pick<
  FilterMenuState,
  'filterYearType' | 'filterStatusType' | 'filterSortOrder' | 'filtersChanged'
>;

export const countChangedFilters = (
  filters: Partial<FilterMenuState> | undefined,
): number => {
  let changedCount = 0;
  if (
    filters?.filterYearType &&
    filters.filterYearType !== defaultFilter.filterYearType
  ) {
    changedCount += 1;
  }
  if (
    filters?.filterStatusType &&
    filters.filterStatusType !== defaultFilter.filterStatusType
  ) {
    changedCount += 1;
  }
  if (
    filters?.filterSortOrder &&
    filters.filterSortOrder !== defaultFilter.filterSortOrder
  ) {
    changedCount += 1;
  }
  return changedCount;
};

export const buildAppliedFilterProfile = <Tab extends string>(
  values: FilterFormValues,
  initialFilters: FilterMenuState<Tab> | undefined,
  setCurrentPage: (page: number) => void,
): FilterProfile<Tab> => {
  const { filterYearType, filterStatusType, filterSortOrder } = values;
  const filtersChanged =
    filterStatusType !== defaultFilter.filterStatusType ||
    filterYearType !== defaultFilter.filterYearType;
  setCurrentPage(1);

  return {
    filterYearType,
    filterStatusType,
    filtersChanged,
    filterSortOrder,
    filterCurrentPage: 1,
    filterActiveTab: initialFilters?.filterActiveTab,
    filterSearchText: initialFilters?.filterSearchText,
  };
};

export const buildDefaultFilterProfile = <Tab extends string>(
  initialFilters: FilterMenuState<Tab> | undefined,
  setCurrentPage: (page: number) => void,
): FilterProfile<Tab> => {
  setCurrentPage(1);

  return {
    filterYearType: defaultFilter.filterYearType,
    filterStatusType: defaultFilter.filterStatusType,
    filtersChanged: defaultFilter.filtersChanged,
    filterCurrentPage: 1,
    filterActiveTab: initialFilters?.filterActiveTab,
    filterSearchText: initialFilters?.filterSearchText,
  };
};
