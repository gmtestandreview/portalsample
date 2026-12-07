import type { ReactElement } from 'react';
import { Row, Col } from 'react-bootstrap';
import { AlertError } from '../../Alert';

interface SavingBranchSelectorErrorProps {
  showError: boolean;
}

const SavingBranchSelectorError = (
  props: Readonly<SavingBranchSelectorErrorProps>,
): ReactElement | null => {
  const { showError } = props;
  if (showError) {
    return (
      <Row className='mb-4'>
        <Col>
          <AlertError className='d-flex'>
            <div className='d-flex justify-content-center justify-content-md-start mb-3 mb-md-0'>
              <div className='bgCircle me-3'>
                <i className='icon-warning' aria-hidden='true' />
              </div>
            </div>
            <div>
              <p className='mb-3'>
                Error trying to save default branch/location. Try again later!
              </p>
            </div>
          </AlertError>
        </Col>
      </Row>
    );
  }
  return null;
};

export default SavingBranchSelectorError;
