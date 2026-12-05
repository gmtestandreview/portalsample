import * as yup from 'yup';
import addressSchema from '../../validationSchemas/addressValidation';
import {
  nullableString,
  websiteUrlSchema,
} from '../../validationSchemas/common';
import '../../validationSchemas/yupExtensions';

type AccountValidationLabels = Readonly<{
  businessOrTradingName: string;
  branchOrLocationName: string;
}>;

export const createAccountSubmitValidation = (
  labels: AccountValidationLabels,
) =>
  yup.object({
    businessOrTradingName: nullableString(labels.businessOrTradingName)
      .allowedFormat(true)
      .minEntered(2)
      .maxLength(160),
    branchOrLocationName: nullableString(labels.branchOrLocationName)
      .allowedFormat(true)
      .minEntered(2)
      .maxLength(160),
    isDefaultOrganisation: yup.boolean().optional(),
    businessWebsiteAddress: websiteUrlSchema(
      'Business website address is not a valid website address',
    )
      .label('Business website address')
      .maxLength(100)
      .optional(),
    streetAddress: addressSchema('Street address'),
    postalAddressSameAsStreetAddress: yup.boolean().optional(),
    postalAddress: yup.mixed().when('postalAddressSameAsStreetAddress', {
      is: false,
      then: (_accountSubmitValidation) => addressSchema('Postal address'),
      otherwise: (_accountSubmitValidation) => yup.mixed(),
    }),
  });

export const organisationDetailsSubmitValidation =
  createAccountSubmitValidation({
    businessOrTradingName: 'Business/trading name',
    branchOrLocationName: 'Branch/location name',
  });

const accountSubmitValidation = createAccountSubmitValidation({
  businessOrTradingName: 'Business or trading name',
  branchOrLocationName: 'Branch or location name',
});

export default accountSubmitValidation;
