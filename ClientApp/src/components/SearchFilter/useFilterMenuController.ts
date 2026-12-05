import type React from 'react';
import { useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import { defaultFilter } from '../../routes/common/constants';
import {
  buildAppliedFilterProfile,
  buildDefaultFilterProfile,
  type FilterFormValues,
  type FilterMenuState,
  type FilterProfile,
} from './filterMenuUtils';

interface UseFilterMenuControllerProps<Tab extends string> {
  initialFilters: FilterMenuState<Tab> | undefined;
  setInitialFilters: (filters: FilterProfile<Tab>) => void;
  setCurrentPage: (page: number) => void;
  saveProfile: (filters: FilterProfile<Tab>) => Promise<void>;
}

export const useFilterMenuController = <Tab extends string>(
  props: Readonly<UseFilterMenuControllerProps<Tab>>,
) => {
  const { initialFilters, setInitialFilters, setCurrentPage, saveProfile } =
    props;
  const [show, setShow] = useState(false);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const formValues = initialFilters ?? defaultFilter;
  const methods = useForm<FilterFormValues>({ values: formValues });

  const onSubmit = async (values: FilterFormValues): Promise<void> => {
    const filters = buildAppliedFilterProfile(
      values,
      initialFilters,
      setCurrentPage,
    );
    setInitialFilters(filters);
    await saveProfile(filters);
  };

  const handleClose = (_event: React.MouseEvent<HTMLButtonElement>): void => {
    setShow(false);
  };

  const handleResetFilters = (
    _event: React.MouseEvent<HTMLButtonElement>,
  ): void => {
    const profile = buildDefaultFilterProfile(initialFilters, setCurrentPage);
    setInitialFilters(profile);
    void saveProfile(profile);
    setShow(false);
  };

  return {
    show,
    setShow,
    closeBtnRef,
    formValues,
    methods,
    onSubmit,
    handleClose,
    handleResetFilters,
  };
};
