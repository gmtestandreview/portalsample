import {
  contactSchema,
  contactSchemaSoft,
  whenAnswerIsNo,
} from './contactValidation';
import './yupExtensions';
import { websiteUrlSchema } from './common';

export const organisationAndContactSubmitFields = () => ({
  businessWebsiteAddress: websiteUrlSchema(
    'Business website address is not a valid website address',
  )
    .label('Business website address')
    .maxLength(100)
    .optional(),
  contact: whenAnswerIsNo('isPrincipalContact', contactSchema),
});

export const organisationAndContactSaveFields = () => ({
  businessWebsiteAddress: websiteUrlSchema(
    'Business website address is not a valid website address',
  )
    .label('Business website address')
    .nullable()
    .maxLength(100),
  contact: whenAnswerIsNo('isPrincipalContact', contactSchemaSoft),
});
