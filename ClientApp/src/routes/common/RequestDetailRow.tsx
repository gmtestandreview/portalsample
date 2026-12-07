import type { ReactNode } from 'react';

type RequestDetailRowProps = Readonly<{
  label: string;
  value: ReactNode;
  labelClassName?: string;
  rowClassName?: string;
}>;

const RequestDetailRow = ({
  label,
  value,
  labelClassName = 'mb-0',
  rowClassName,
}: RequestDetailRowProps) => (
  <dl className={`request-detail-row ${rowClassName ?? ''}`}>
    <dt className={labelClassName}>{label}</dt>
    <dd className='mb-0 text-break'>{value}</dd>
  </dl>
);

export default RequestDetailRow;
