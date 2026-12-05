import { PatternApprovalStatusEnumDto } from '../../../api/web-api-client';
import type { RadioButtonProps } from '../../Inputs/RhfRadioButton/types';
import { DashboardTab } from '../types';
import { useAccountDispatch } from '../../../authentication/hooks';
import type { PaFilterMenuProps } from './paFilterMenuProps';
import renderFilterMenu from '../renderFilterMenu';
import { useFilterMenuController } from '../useFilterMenuController';

/** Provides filter controls for pattern approval dashboard requests. */
const PaFilterMenu = (props: Readonly<PaFilterMenuProps>) => {
  const {
    containerClassName = '', // default props
    initialFilters,
    setInitialFilters,
    setCurrentPage,
  } = props;
  const accountDispatch = useAccountDispatch();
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
      await accountDispatch?.setUserProfile({
        patternApprovalDashboard: filters,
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
      label: 'On hold - waiting on customer',
      value: PatternApprovalStatusEnumDto.OnHold,
      id: 'filterStatusType-awaiting',
    },
    {
      label: 'In progress - with NMI',
      value: PatternApprovalStatusEnumDto.InProgress,
      id: 'filterStatusType-inprogress',
    },
    {
      label: 'Completed',
      value: PatternApprovalStatusEnumDto.Completed,
      id: 'filterStatusType-completed',
    },
  ];

  const filterYear: RadioButtonProps<string>[] = [
    {
      label: 'Show all years',
      value: 'allYears',
      id: 'filterYearType-All',
    },
    {
      label: 'Within 2 years',
      value: 'withintwoyears',
      id: 'filterYearType-withintwoyears',
    },
    {
      label: 'Older than 2 years',
      value: 'olderthantwoyears',
      id: 'filterYearType-olderthantwoyears',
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
      initialFilters?.filterActiveTab === DashboardTab.Drafts,
    handleClose,
    handleResetFilters,
    onSubmit,
  });
};

export default PaFilterMenu;
