import type { ReactNode } from 'react';
import type { CustomPaginationProps } from './types';
import useVisiblePageRange from './useVisiblePageRange';

interface PageButtonProps {
  page: number;
  currentPage: number;
  label: string;
  title?: string;
  isDisabled?: boolean;
  onPageChange: (page: number) => void;
  children: ReactNode;
  className?: string;
}

const PageButton = ({
  page,
  currentPage,
  label,
  title,
  isDisabled = false,
  onPageChange,
  children,
  className = '',
}: Readonly<PageButtonProps>) => (
  <li className='pagination-item'>
    <button
      type='button'
      className={`pagination-link ${className}`}
      aria-label={label}
      title={title}
      aria-current={page === currentPage ? 'page' : undefined}
      disabled={isDisabled}
      onClick={() => {
        onPageChange(page);
      }}
    >
      {children}
    </button>
  </li>
);

/** Renders accessible page navigation for a paginated result set. */
const CustomPagination = (props: Readonly<CustomPaginationProps>) => {
  const {
    containerClassName = '',
    className = '',
    currentPage,
    totalPages,
    onPageChange,
    visiblePageRange: initialVisiblePageRange = 10,
  } = props;
  const visiblePageRange = useVisiblePageRange(initialVisiblePageRange);
  const halfRange = Math.floor(visiblePageRange / 2);
  let startPage = Math.max(1, currentPage - halfRange);
  let endPage = Math.min(totalPages, currentPage + halfRange);

  if (currentPage <= halfRange) {
    endPage = Math.min(totalPages, visiblePageRange);
  } else if (currentPage + halfRange > totalPages) {
    startPage = Math.max(1, totalPages - visiblePageRange + 1);
  }

  const visiblePages = Array.from(
    { length: Math.max(0, endPage - startPage + 1) },
    (_, index) => startPage + index,
  );

  return (
    <nav
      className='pagination-nav'
      aria-label='Results page navigation'
      hidden={totalPages <= 1}
    >
      <div className={containerClassName}>
        <ul className={`pagination-list ${className}`}>
          <PageButton
            page={1}
            currentPage={currentPage}
            label='Go to first page'
            title='Go to first page'
            onPageChange={onPageChange}
            className={`firstpage ${startPage > 1 ? '' : 'pagination-control-hidden'}`}
          >
            <i
              className='icon icon-doublechevron-left fs-7'
              aria-hidden='true'
            />
          </PageButton>
          <PageButton
            page={Math.max(1, currentPage - 1)}
            currentPage={currentPage}
            label='Go back a page'
            title='Go back a page'
            isDisabled={currentPage === 1}
            onPageChange={onPageChange}
            className='prev'
          >
            <i className='icon icon-chevron-left fs-7' aria-hidden='true' />
          </PageButton>
          {visiblePages.map((page) => (
            <PageButton
              key={page}
              page={page}
              currentPage={currentPage}
              label={`Page ${page}`}
              onPageChange={onPageChange}
            >
              {page}
            </PageButton>
          ))}
          <PageButton
            page={Math.min(totalPages, currentPage + 1)}
            currentPage={currentPage}
            label='Go forward a page'
            title='Go forward a page'
            isDisabled={currentPage === totalPages}
            onPageChange={onPageChange}
            className='next'
          >
            <i className='icon icon-chevron-right fs-7' aria-hidden='true' />
          </PageButton>
          <PageButton
            page={totalPages}
            currentPage={currentPage}
            label='Go to last page'
            title='Go to last page'
            onPageChange={onPageChange}
            className={`lastpage ${endPage < totalPages ? '' : 'pagination-control-hidden'}`}
          >
            <i
              className='icon icon-doublechevron-right fs-7'
              aria-hidden='true'
            />
          </PageButton>
        </ul>
      </div>
      <p className='small text-center' aria-live='polite' aria-atomic='true'>
        Page {currentPage} of {totalPages}
      </p>
    </nav>
  );
};

export default CustomPagination;
