import { Col, Row } from 'react-bootstrap';
import type { RequestForQuoteDto } from '../../api/web-api-client';
import { formatFullName } from '../../utils';
import ContactDetails from '../Utilities/contactDetails';
import DateColumn from './DateColumn';

type RequestDetailsDisplay = 'instrument' | 'request';

export interface RequestDetailsContentProps {
  /** Request data used to render instrument, submission, and contact details. */
  requestForQuote: RequestForQuoteDto;
  /** Optional reference shown alongside the request details. */
  sourceReferenceId: string | undefined;
  /** Selects the request or instrument presentation of the same detail data. */
  display: RequestDetailsDisplay;
}

const RequestDetailsContent = ({
  requestForQuote,
  sourceReferenceId,
  display,
}: Readonly<RequestDetailsContentProps>) => {
  const {
    serialNumber,
    manufacturer,
    model,
    description,
    measurementCategory,
    artefactType,
    requestSubmitted,
    contactDetails,
  } = requestForQuote;
  const valueClassName = display === 'request' ? 'small text-break' : 'small';
  const descriptionClassName =
    display === 'request'
      ? 'small text-break text-truncate text-truncate-2'
      : 'small';

  return (
    <Row>
      <Col lg={4} md={6}>
        <Row>
          <Col>
            <h4 className='h6 mb-0'>Instrument/artefact</h4>
          </Col>
        </Row>
        {!!serialNumber && (
          <Row>
            <Col className='fw-bold small'>Serial:</Col>
            <Col className={valueClassName}>{serialNumber}</Col>
          </Row>
        )}
        <Row>
          <Col className='fw-bold small'>Manufacturer:</Col>
          <Col className={valueClassName}>{manufacturer}</Col>
        </Row>
        <Row>
          <Col className='fw-bold small'>Model:</Col>
          <Col className={valueClassName}>{model}</Col>
        </Row>
        {!!description && (
          <Row>
            <Col className='fw-bold small'>Description:</Col>
            <Col className={descriptionClassName}>{description}</Col>
          </Row>
        )}
      </Col>
      <Col lg={4} md={6}>
        <Row>
          <Col>
            <h4 className='h6 mb-0'>
              <span className='visually-hidden'>Measurement type</span>
              <br />
            </h4>
          </Col>
        </Row>
        <Row>
          <Col className='fw-bold small'>Measurement category:</Col>
          <Col className='small'>{measurementCategory}</Col>
        </Row>
        <Row>
          <Col className='fw-bold small'>Instrument/artefact type:</Col>
          <Col className='small'>{artefactType}</Col>
        </Row>
        {!!requestSubmitted && (
          <Row>
            <Col className='fw-bold small'>Request submitted:</Col>
            <DateColumn date={requestSubmitted} />
          </Row>
        )}
      </Col>
      <Col lg={4} md={6}>
        {!!sourceReferenceId && (
          <Row>
            <Col xs={6} md={5} lg={5} className='fw-bold small'>
              <span className='text-nowrap'>
                <i
                  className='icon-info bgCircle me-1'
                  aria-label='Info note: This is the previous request Ref ID'
                  title='Info note: This is the previous request Ref ID'
                />
                {display === 'instrument' ? ' Previous' : 'Previous'}
              </span>{' '}
              <span className='text-nowrap'>Ref ID:</span>
            </Col>
            <Col xs={6} md={7} lg={7} className='small text-nowrap'>
              {sourceReferenceId}
            </Col>
          </Row>
        )}
        <ContactDetails
          label='Request main contact'
          name={formatFullName(contactDetails)}
          businessPhone={contactDetails?.businessPhone}
          mobilePhone={contactDetails?.mobilePhone}
          email={contactDetails?.email}
        />
      </Col>
    </Row>
  );
};

export default RequestDetailsContent;
