import OrganisationDetailsFields from './OrganisationDetailsFields';

/** Renders the organisation name, registration, and address fields. */
const OrganisationDetails = () => (
  <OrganisationDetailsFields
    streetAddressPlaceholder='Start typing the main business address'
    postalAddressPlaceholder='Start typing the main business postal address'
  />
);

export default OrganisationDetails;
