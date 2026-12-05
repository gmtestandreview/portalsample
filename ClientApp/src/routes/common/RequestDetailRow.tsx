import type { ReactNode } from 'react';
import { Col, Row } from 'react-bootstrap';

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
  <Row className={rowClassName}>
    <Col xs={12} md={5} lg={4} xl={3}>
      <div className={labelClassName}>{label}</div>
    </Col>
    <Col xs={12} md={7} lg={8} xl={9}>
      <p className='mb-0 text-break'>{value}</p>
    </Col>
  </Row>
);

export default RequestDetailRow;
