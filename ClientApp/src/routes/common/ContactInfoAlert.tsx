import type { ReactNode } from 'react';
import { AlertInfo } from '../../components/Alert';

/** Renders the shared information callout used on contact forms. */
const ContactInfoAlert = ({
  children,
}: Readonly<{
  /** Contact guidance rendered inside the shared informational alert. */
  children: ReactNode;
}>) => (
  <AlertInfo testId='info-summary' className='d-flex mb-4'>
    <div className='d-flex justify-content-center justify-content-md-start mb-3 mb-md-0'>
      <div className='bgCircle mb-3 me-3'>
        <i className='icon-info' aria-hidden='true' />
      </div>
    </div>
    <div>{children}</div>
  </AlertInfo>
);

export default ContactInfoAlert;
