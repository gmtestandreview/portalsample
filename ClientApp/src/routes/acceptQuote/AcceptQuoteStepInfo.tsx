import type { ReactNode } from 'react';
import { Alert } from 'react-bootstrap';
import BlockUISpinner from '../../components/BlockUISpinner';

type Props = Readonly<{
  children: ReactNode;
  isLoading: boolean;
  showInfo: boolean;
}>;

const AcceptQuoteStepInfo = ({ children, isLoading, showInfo }: Props) => (
  <>
    {isLoading && (
      <BlockUISpinner>
        <p>Loading...</p>
      </BlockUISpinner>
    )}
    {showInfo && (
      <Alert
        variant='info'
        data-testid='info-summary'
        role='status'
        aria-live='polite'
        className='d-flex mb-4'
      >
        <div className='d-flex justify-content-center justify-content-md-start mb-3 mb-md-0'>
          <div className='bgCircle mb-3 me-3'>
            <i className='icon-info' aria-hidden='true' />
          </div>
        </div>
        <div>{children}</div>
      </Alert>
    )}
  </>
);

export default AcceptQuoteStepInfo;
