export const NotificationMessageMock = ({
  message,
  onClose,
}: {
  message: string;
  onClose: () => void;
}) => (
  <button type='button' data-testid='notification-message' onClick={onClose}>
    {message}
  </button>
);

export const StatusPillMock = ({ status }: { status: string }) => (
  <span data-testid='status-pill'>{status}</span>
);

export const createPaginationMock =
  ({
    nextPage,
    pageLabel,
    includeCurrentPage = false,
  }: {
    nextPage: (currentPage: number) => number;
    pageLabel: (currentPage: number) => string;
    includeCurrentPage?: boolean;
  }) =>
  ({
    currentPage,
    totalPages,
    onPageChange,
  }: {
    currentPage: number;
    totalPages: number;
    onPageChange: (page: number) => void;
  }) => (
    <button
      type='button'
      data-testid='pagination'
      {...(includeCurrentPage ? { 'data-current': currentPage } : {})}
      data-total={totalPages}
      onClick={() => {
        onPageChange(nextPage(currentPage));
      }}
    >
      {pageLabel(currentPage)}
    </button>
  );

export const QuotationPaginationMock = createPaginationMock({
  nextPage: (currentPage) => currentPage + 1,
  pageLabel: (currentPage) => `Page ${currentPage}`,
});

export const AppMessagesPaginationMock = createPaginationMock({
  nextPage: () => 2,
  pageLabel: () => 'next page',
  includeCurrentPage: true,
});
