import { Col } from 'react-bootstrap';
import { formattedDate } from './requestListUtils';

const DateColumn = (props: Readonly<{ date: Date | string | undefined }>) => {
  const { date } = props;
  return <Col className='small'>{formattedDate(date)}</Col>;
};

export default DateColumn;
