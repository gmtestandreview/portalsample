import OrganisationDetailsFields from './OrganisationDetailsFields';

/** Renders the account details fields used during account setup. */
const AccountDetails = () => (
  <OrganisationDetailsFields
    streetAddressPlaceholder='Enter the main business address'
    postalAddressPlaceholder='Enter the main business postal address'
  />
);

export default AccountDetails;
