import type { FilterMenuProps } from './filterMenuProps';
import { StatusEnumDto } from '../../api/web-api-client';
import type { RadioButtonProps } from '../Inputs/RhfRadioButton/types';
import { DashboardTab } from './types';
import { useAccountDispatch } from '../../authentication/hooks';
import renderFilterMenu from './renderFilterMenu';
import { useFilterMenuController } from './useFilterMenuController';

/** Provides filter controls for dashboard requests. */
const FilterMenu = (props: Readonly<FilterMenuProps>) => {
  const {
    containerClassName = '', // default props
    initialFilters,
    setInitialFilters,
    setCurrentPage,
  } = props;
  const accountContext = useAccountDispatch();
  const {
    show,
    setShow,
    closeBtnRef,
    formValues,
    methods,
    onSubmit,
    handleClose,
    handleResetFilters,
  } = useFilterMenuController({
    initialFilters,
    setInitialFilters,
    setCurrentPage,
    saveProfile: async (filters) => {
      await accountContext?.setUserProfile({
        testingCalibrationDashboard: filters,
      });
    },
  });

  const filterStatus: RadioButtonProps<string>[] = [
    {
      label: 'Show all statuses',
      value: 'allStatuses',
      id: 'filterStatusType-All',
    },
    {
      label: 'Quote request submitted',
      value: StatusEnumDto.Submitted,
      id: 'filterStatusType-submitted',
    },
    {
      label: 'Awaiting customer action',
      value: StatusEnumDto.AwaitingClientInformation,
      id: 'filterStatusType-awaiting',
    },
    {
      label: 'Quote offer is available',
      value: StatusEnumDto.QuoteAvailable,
      id: 'filterStatusType-offer',
    },
    {
      label: 'Report is available',
      value: StatusEnumDto.ReportIssued,
      id: 'filterStatusType-report-available',
    },
  ];

  const filterYear: RadioButtonProps<string>[] = [
    {
      label: 'Show all years',
      value: 'allYears',
      id: 'filterYearType-All',
    },
    {
      label: 'Current year - 2025',
      value: '2025',
      id: 'filterYearType-2025',
    },
    {
      label: 'Previous year - 2024',
      value: '2024',
      id: 'filterYearType-2024',
    },
  ];

  return renderFilterMenu({
    containerClassName,
    initialFilters,
    formValues,
    methods,
    filterStatus,
    filterYear,
    show,
    setShow,
    closeBtnRef,
    statusFilterDisabled:
      initialFilters?.filterActiveTab === DashboardTab.Drafts ||
      initialFilters?.filterActiveTab === DashboardTab.Instruments,
    yearClassName: 'my-2',
    handleClose,
    handleResetFilters,
    onSubmit,
  });
};

export default FilterMenu;
