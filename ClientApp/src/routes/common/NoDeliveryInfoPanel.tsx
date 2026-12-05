import { Alert } from 'react-bootstrap';

type Props = Readonly<{
  variant: 'basic' | 'info';
}>;

const NoDeliveryInfoPanel = ({ variant }: Props) => (
  <Alert
    variant={variant}
    role='status'
    aria-live='off'
    className='d-flex mb-4'
  >
    <div className='d-flex justify-content-center justify-content-md-start mb-3 mb-md-0'>
      <div className='-bgCircle mb-3 me-3'>
        <i className='icon-warning text-primary' aria-hidden='true' />
      </div>
    </div>
    <div>
      <p className='mb-0 visually-hidden'>
        <strong>Important information</strong>
      </p>
      <p className='mb-0'>
        This quotation does not require the delivery or return of the
        instrument/artefact to the NMI.
        <br />
        Contact your NMI test officer for further details.
      </p>
    </div>
  </Alert>
);

export default NoDeliveryInfoPanel;
