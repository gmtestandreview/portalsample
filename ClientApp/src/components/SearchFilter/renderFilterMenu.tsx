import type React from 'react';
import { Row, Col, Form, Container } from 'react-bootstrap';
import { Button, Dialog, DialogTrigger, Popover } from 'react-aria-components';
import {
  FormProvider,
  type SubmitHandler,
  type UseFormReturn,
} from 'react-hook-form';
import type { RadioButtonProps } from '../Inputs/RhfRadioButton/types';
import RhfRadioButtonGroup from '../Inputs/RhfRadioButtonGroup';
import SecondaryButton from '../Buttons/SecondaryButton';
import PrimaryButton from '../Buttons/PrimaryButton';
import { defaultFilter } from '../../routes/common/constants';
import { trackGAEvent } from '../../analytics/GoogleAnalytics';
import {
  countChangedFilters,
  type FilterFormValues,
  type FilterMenuState,
} from './filterMenuUtils';

interface RenderFilterMenuProps {
  containerClassName: string;
  initialFilters: FilterMenuState | undefined;
  formValues: FilterFormValues;
  methods: UseFormReturn<FilterFormValues>;
  filterStatus: RadioButtonProps<string>[];
  filterYear: RadioButtonProps<string>[];
  show: boolean;
  setShow: React.Dispatch<React.SetStateAction<boolean>>;
  closeBtnRef: React.RefObject<HTMLButtonElement | null>;
  statusFilterDisabled: boolean;
  yearClassName?: string;
  handleClose: (event: React.MouseEvent<HTMLButtonElement>) => void;
  handleResetFilters: (event: React.MouseEvent<HTMLButtonElement>) => void;
  onSubmit: SubmitHandler<FilterFormValues>;
}

const renderFilterMenu = ({
  containerClassName,
  initialFilters,
  formValues,
  methods,
  filterStatus,
  filterYear,
  show,
  setShow,
  closeBtnRef,
  statusFilterDisabled,
  yearClassName,
  handleClose,
  handleResetFilters,
  onSubmit,
}: Readonly<RenderFilterMenuProps>) => {
  const { handleSubmit, reset } = methods;

  return (
    <div
      id='search-filter-dropdown'
      data-testid='search-filter-dropdown'
      className={containerClassName}
    >
      <DialogTrigger
        isOpen={show}
        onOpenChange={(isOpen) => {
          trackGAEvent('search-filter-dropdown');
          setShow(isOpen);
          if (!isOpen) closeBtnRef.current?.click();
        }}
      >
        <Button
          id='filter-dropdown'
          className='btn btn-secondary'
          aria-label={
            initialFilters?.filtersChanged
              ? `Filters, ${countChangedFilters(initialFilters)} applied`
              : 'Filters, no filters applied'
          }
        >
          <i className='icon-article ms-md-1 me-md-2' aria-hidden='true' />
          <span>
            <span className='d-none d-md-inline-block'>{'Filters '}</span>
            <span className='me-md-2'>
              <output
                className={`badge badge-sm rounded-pill d-inline fade show ${
                  initialFilters?.filtersChanged
                    ? 'bg-dark-red text-white'
                    : 'bg-transparent text-dark'
                }`}
                style={{ fontFamily: 'monospace', top: '-10px' }}
              >
                {initialFilters?.filtersChanged ? (
                  `${countChangedFilters(initialFilters)}`
                ) : (
                  <span aria-hidden='true'>&nbsp;</span>
                )}
              </output>
            </span>
            <span className='visually-hidden'>{' applied'}</span>
          </span>
        </Button>
        <Popover
          placement='bottom end'
          className={`filter-menu ${containerClassName} shadow`}
        >
          <Dialog aria-label='Filter Menu'>
            <FormProvider {...methods}>
              <Form>
                <Container>
                  <Row className='mb-3 g-0'>
                    <Col xs={10} md={11}>
                      <Row>
                        <h3 className='visually-hidden'>
                          Select your dashboard filter options
                        </h3>
                        <Col xs={12} sm={6} className='pt-2'>
                          <RhfRadioButtonGroup
                            legend='Status'
                            name='filterStatusType'
                            isSummary={false}
                            id='q-filterStatusType'
                            options={filterStatus}
                            onChange={() => {
                              trackGAEvent('FilterStatusType');
                            }}
                            disabled={statusFilterDisabled}
                          />
                        </Col>
                        <Col xs={12} sm={6} className='pt-2'>
                          <RhfRadioButtonGroup
                            legend='Year'
                            name='filterYearType'
                            id='q-filterYearType'
                            isSummary={false}
                            className={yearClassName}
                            options={filterYear}
                            onChange={() => {
                              trackGAEvent('Filteryeartype');
                            }}
                          />
                        </Col>
                      </Row>
                    </Col>
                    <Col xs={2} md={1} className='text-end'>
                      <SecondaryButton
                        type='button'
                        ref={closeBtnRef}
                        data-testid='close-filter-button'
                        onClick={(event) => {
                          trackGAEvent('CloseFilter');
                          handleClose(event);
                          reset(formValues);
                        }}
                        className='btn-tertiary ms-md-auto'
                      >
                        <i className='icon-close me-1' aria-hidden='true' />
                        <span className='visually-hidden'>
                          Close filter menu
                        </span>
                      </SecondaryButton>
                    </Col>
                  </Row>
                  <Row className='mb-3'>
                    <Col>
                      <div className='d-grid w-100 gap-3 d-md-flex justify-content-md-between'>
                        <SecondaryButton
                          type='button'
                          data-testid='cancel-filter-button'
                          onClick={(event) => {
                            trackGAEvent('CancelFilter');
                            handleClose(event);
                            reset(formValues);
                          }}
                          className='btn-tertiary me-md-auto -mb-4 order-2 order-md-0'
                        >
                          <i className='icon-close me-1' aria-hidden='true' />
                          {' Cancel'}
                        </SecondaryButton>
                        <div className='d-grid gap-4 d-md-flex'>
                          <SecondaryButton
                            type='button'
                            data-testid='reset-filter-button'
                            onClick={(event) => {
                              trackGAEvent('ResetFilter');
                              handleResetFilters(event);
                              reset(defaultFilter);
                            }}
                            className='me-md-auto order-2 order-md-0'
                          >
                            Reset
                          </SecondaryButton>
                          <PrimaryButton
                            type='button'
                            data-testid='apply-filter-button'
                            onClick={(event) => {
                              trackGAEvent('ApplyFilter');
                              void handleSubmit(onSubmit)();
                              handleClose(event);
                            }}
                            className='ms-md-auto'
                          >
                            Show results
                          </PrimaryButton>
                        </div>
                      </div>
                    </Col>
                  </Row>
                </Container>
              </Form>
            </FormProvider>
          </Dialog>
        </Popover>
      </DialogTrigger>
    </div>
  );
};

export default renderFilterMenu;
