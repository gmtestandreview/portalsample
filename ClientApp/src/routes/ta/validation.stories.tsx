import { expect } from 'storybook/test';
import preview from '../../../../.storybook/preview';
import {
  PatternApprovalRequiredValues,
  PatternApprovalRequiredValueOptions,
  YesNo,
} from '../../api/web-api-client';
import {
  applicationAndInstrumentSaveValidation,
  applicationAndInstrumentSubmitValidation,
  isOtherApprovalOptionSelectionValid,
  organisationAndContactSaveValidation,
  organisationAndContactSubmitValidation,
  patternApprovalOrgAndContactSaveValidation,
  patternApprovalOrgAndContactSubmitValidation,
  summaryAndSaveValidation,
  summaryAndSubmitValidation,
  supportingDocsSaveValidation,
  supportingDocsSubmitValidation,
} from './validation';

const ValidationExamples = () => (
  <p>Type approval validation examples run in this story.</p>
);

const validationCases: (() => Promise<boolean>)[] = [
  () =>
    organisationAndContactSubmitValidation.isValid({
      isManufacturer: YesNo.No,
    }),
  () =>
    organisationAndContactSubmitValidation.isValid({
      isManufacturer: YesNo.Yes,
    }),
  () => organisationAndContactSaveValidation.isValid({}),
  () => supportingDocsSaveValidation.isValid({ form: { documents: [] } }),
  () => supportingDocsSubmitValidation.isValid({ form: { documents: [] } }),
  () =>
    supportingDocsSubmitValidation.isValid({
      form: { documents: [{ attachmentCategory: 'certificate' }] },
    }),
  () =>
    supportingDocsSubmitValidation.isValid({
      form: { documents: [{ attachmentCategory: null }] },
    }),
  () =>
    patternApprovalOrgAndContactSubmitValidation.isValid({
      isPrincipalContact: YesNo.No,
      isPrincipalInvoiceContact: YesNo.Yes,
      isManufacturer: YesNo.Yes,
    }),
  () =>
    patternApprovalOrgAndContactSaveValidation.isValid({
      isPrincipalContact: YesNo.No,
      isPrincipalInvoiceContact: YesNo.No,
      isManufacturer: YesNo.No,
    }),
  () =>
    applicationAndInstrumentSubmitValidation.isValid({
      patternApprovalType: PatternApprovalRequiredValues.NewCertificate,
      newSubOptions: [],
      instrumentCategory: 'mass',
      instrumentType: 'balance',
      make: 'NMI',
      model: 'Balance',
      summary: 'A valid application summary',
    }),
  () =>
    applicationAndInstrumentSubmitValidation.isValid({
      patternApprovalType: PatternApprovalRequiredValues.Variation,
      varSubOptions: [
        PatternApprovalRequiredValueOptions.VariationtoanExistingCoA,
      ],
      certificateNumber: 'CA123',
      summary: 'A valid variation summary',
    }),
  () =>
    applicationAndInstrumentSubmitValidation.isValid({
      patternApprovalType: PatternApprovalRequiredValues.OtherApproval,
      othSubOptions: [
        PatternApprovalRequiredValueOptions.CertificateCancellation,
        PatternApprovalRequiredValueOptions.ReviewofApproval,
      ],
      summary: 'A valid other approval summary',
    }),
  () =>
    applicationAndInstrumentSubmitValidation.isValid({
      patternApprovalType: PatternApprovalRequiredValues.OtherApproval,
      othSubOptions: [PatternApprovalRequiredValueOptions.ReviewofApproval],
      summary: 'A valid other approval summary',
    }),
  () =>
    applicationAndInstrumentSubmitValidation.isValid({
      patternApprovalType: PatternApprovalRequiredValues.OtherApproval,
      summary: 'A valid other approval summary',
    }),
  () => Promise.resolve(isOtherApprovalOptionSelectionValid('not-an-array')),
  () =>
    applicationAndInstrumentSubmitValidation.isValid({
      patternApprovalType: PatternApprovalRequiredValues.OtherApproval,
      othSubOptions: [
        PatternApprovalRequiredValueOptions.CertificateCancellation,
        PatternApprovalRequiredValueOptions.ProvisionalCertificate,
      ],
      summary: 'A valid other approval summary',
    }),
  () =>
    applicationAndInstrumentSubmitValidation.isValid({
      patternApprovalType: PatternApprovalRequiredValues.Amendment,
      summary: '',
    }),
  () =>
    applicationAndInstrumentSubmitValidation.isValid({
      patternApprovalType: PatternApprovalRequiredValues.NewCertificate,
      instrumentCategory: '',
      instrumentType: '',
      newSubOptions: [
        PatternApprovalRequiredValueOptions.CertificateofApproval,
      ],
      summary: 'Invalid; summary',
    }),
  () =>
    applicationAndInstrumentSaveValidation.isValid({
      patternApprovalType: PatternApprovalRequiredValues.NewCertificate,
      instrumentCategory: 'mass',
      instrumentType: 'balance',
      summary: 'Invalid; summary',
    }),
  () =>
    applicationAndInstrumentSaveValidation.isValid({
      patternApprovalType: PatternApprovalRequiredValues.NewCertificate,
      summary: '',
    }),
  () => summaryAndSubmitValidation.isValid({}),
  () =>
    summaryAndSubmitValidation.isValid({
      acceptNMIP106: true,
      acceptTermsAndConditions: true,
      acceptDeclaration: true,
    }),
  () => summaryAndSaveValidation.isValid({}),
];

const runValidationCases = () =>
  Promise.all(validationCases.map((run) => run()));

const meta = preview.meta({
  title: 'Routes/TypeApproval/Validation',
  component: ValidationExamples,
});

export const ValidationContracts = meta.story({
  play: async ({ canvas }) => {
    await expect(
      await canvas.findByText(
        'Type approval validation examples run in this story.',
      ),
    ).toBeVisible();
    await expect(await runValidationCases()).toEqual([
      false,
      true,
      true,
      true,
      false,
      true,
      false,
      false,
      true,
      false,
      true,
      false,
      true,
      false,
      true,
      false,
      true,
      false,
      false,
      true,
      true,
      true,
      true,
    ]);
  },
});
