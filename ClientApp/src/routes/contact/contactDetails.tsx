import Row from 'react-bootstrap/Row';
import RhfContactDetails from '../../components/forms/CommonForms/RhfContactDetails';
import ContactInfoAlert from '../common/ContactInfoAlert';

/** Renders the contact details fields used in account and request forms. */
const ContactDetails = () => {
  return (
    <>
      <ContactInfoAlert>
        <p className='mb-0'>
          <strong>Important information</strong>
        </p>
        <p>
          Your contact details are the stored contact information which can be
          used for new request that you submit on this portal.
        </p>
      </ContactInfoAlert>
      <Row className='mb-4'>
        <h2 className='mb-2 h3'>Contact</h2>
        <p className='mb-4'>Please fill out your contact details</p>
        <RhfContactDetails
          key='contact'
          name='contact'
          roleLabel='Role (optional)'
        />
      </Row>
    </>
  );
};

export default ContactDetails;
