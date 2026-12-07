import type { ReactNode } from 'react';
import { AlertInfo } from '../../components/Alert';
import BlockUISpinner from '../../components/BlockUISpinner';

type Props = Readonly<{
  /** Informational content shown when the step has guidance to display. */
  children: ReactNode;
  /** Shows the blocking loading indicator while step data is loading. */
  isLoading: boolean;
  /** Shows the informational alert beneath the loading state when true. */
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
      <AlertInfo testId='info-summary' className='d-flex mb-4'>
        <div className='d-flex justify-content-center justify-content-md-start mb-3 mb-md-0'>
          <div className='bgCircle mb-3 me-3'>
            <i className='icon-info' aria-hidden='true' />
          </div>
        </div>
        <div>{children}</div>
      </AlertInfo>
    )}
  </>
);

export default AcceptQuoteStepInfo;
