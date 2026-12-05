export interface CustomPaginationHeaderProps {
  totalCount: number;
  pageSize: number;
  currentPage: number;
}

/** Displays the visible result range and total result count for a page. */
const CustomPaginationHeader = ({
  totalCount,
  pageSize,
  currentPage,
}: Readonly<CustomPaginationHeaderProps>) => {
  const firstVisibleResult = (currentPage - 1) * pageSize + 1;
  const lastVisibleResult = Math.min(currentPage * pageSize, totalCount);

  return (
    <span hidden={totalCount <= 0}>
      {'Displaying '}
      <strong>
        {firstVisibleResult}
        {' - '}
        {lastVisibleResult}
      </strong>
      {' of '}
      <strong>{totalCount}</strong>
      <span className='visually-hidden'>{' Results'}</span>
    </span>
  );
};

export default CustomPaginationHeader;
