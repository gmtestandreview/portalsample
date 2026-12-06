import { Col, Row } from 'react-bootstrap';
import { Button, Disclosure, DisclosurePanel } from 'react-aria-components';

const ApplicationTimeline = () => {
  return (
    <Row id='application-timeline-recent' className='timeline-items mb-4'>
      <Col>
        <Disclosure defaultExpanded className='recent-details'>
          <h2 className='mb-3'>
            <Button
              slot='trigger'
              id='recent-timeline-toggle'
              className='timeline-toggle btn-tertiary d-flex align-items-center'
            >
              <i className='icon-chevron-right me-2 p-2' aria-hidden='true' />
              Recent
            </Button>
          </h2>
          <DisclosurePanel
            id='recent-collapse-section'
            className='-details-text'
          >
            <div className='ms-5 py-2'>
              <p>
                <strong>
                  No information is available for this section at this time.
                </strong>
              </p>
            </div>
          </DisclosurePanel>
        </Disclosure>
      </Col>
    </Row>
  );
};

export default ApplicationTimeline;
