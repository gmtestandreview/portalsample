export interface CustomPaginationProps {
  /** Additional classes applied to the wrapper around the pagination control. */
  containerClassName?: string;
  /** Additional classes applied to the pagination list. */
  className?: string;
  /** One-based index of the currently selected page. */
  currentPage: number;
  /** Total number of pages; controls are hidden when this is one or fewer. */
  totalPages: number;
  /** Called with a valid one-based page number after a page is selected. */
  onPageChange: (page: number) => void;
  /** Initial number of page links to show; the responsive hook may adjust it. */
  visiblePageRange?: number;
}
