import preview from '../../../../.storybook/preview';
import { within, expect } from 'storybook/test';
import { PatternApprovalRequiredValues, Title } from '../../api/web-api-client';
import { withPortalProviders } from '../../storybook/storybookHarness';
import SummaryAndSubmit from './summaryAndSubmit';

/**
 * `SummaryAndSubmit` is the final step of the type-approval wizard. It presents the
 * captured Organisation, Application and Supporting-documents sections as review
 * accordions, plus the terms-and-conditions declarations the applicant must accept
 * before submitting. While editable it shows review guidance and Edit buttons; once
 * submitted it shows a back-to-dashboard link. All sections are form-bound.
 */
const initialValues = {
  organisationAndContact: {},
  applicationAndInstrument: {},
  supportingDocuments: { form: { documents: [] } },
  acceptNMIP106: false,
  acceptTermsAndConditions: false,
  acceptDeclaration: false,
};

const meta = preview.meta({
  title: 'Routes/TypeApproval/SummaryAndSubmit',
  component: SummaryAndSubmit,
  decorators: [withPortalProviders],
  parameters: {
    layout: 'fullscreen',
    portal: {
      authenticated: true,
      initialEntries: ['/ta/PA-1/summary'],
      rhf: { defaultValues: initialValues },
    },
  },
  args: {
    name: 'summaryAndSubmit',
    isSubmitted: false,
  },
});

export const Editable = meta.story({
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await expect(canvas.getByText('Organisation details')).toBeVisible();
    await expect(canvas.getByText('Terms and conditions')).toBeVisible();
    await expect(
      canvas.getByText(/before you submit your request/i),
    ).toBeVisible();
  },
});

export const Submitted = meta.story({
  args: {
    isSubmitted: true,
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await expect(canvas.getByTestId('back-button')).toBeVisible();
    await expect(
      canvas.queryByText(/before you submit your request/i),
    ).toBeNull();
  },
});

export const SummaryDataCoverage = meta.story({
  parameters: {
    portal: {
      rhf: {
        defaultValues: {
          organisationAndContact: {
            isManufacturer: 'unrecognized-organisation',
            isPrincipalContact: 'No',
            isPrincipalInvoiceContact: 'No',
            streetAddress: {
              suburb: 'Sydney',
              state: 'NSW',
              postcode: '2000',
            },
            contact: { title: '', firstName: 'Taylor' },
            invoiceContact: {
              title: Title.Other,
              titleOther: 'Professor',
            },
          },
          applicationAndInstrument: {
            patternApprovalType: PatternApprovalRequiredValues.OtherApproval,
            othSubOptions: 'unrecognized-option',
            instrumentCategory: 'unlisted-category',
          },
          supportingDocuments: { form: { documents: [] } },
        },
      },
    },
  },
  play: async ({ canvas }) => {
    await expect(await canvas.findByText('Application details')).toBeVisible();
    const emptyFieldLabels = await canvas.findAllByText('No details added');
    await expect(emptyFieldLabels.length).toBeGreaterThan(0);
    await expect(canvas.getByText('Professor')).toBeVisible();
  },
});

export const VariationSummaryDetails = meta.story({
  parameters: {
    portal: {
      rhf: {
        defaultValues: {
          organisationAndContact: {
            isManufacturer: 'Yes',
            isPrincipalContact: 'No',
            isPrincipalInvoiceContact: 'Yes',
            contact: { title: 'Ms', firstName: 'Casey' },
            streetAddress: {
              line1: '1 Main Street',
              suburb: 'Sydney',
              state: 'NSW',
              postcode: '2000',
            },
          },
          applicationAndInstrument: {
            patternApprovalType: PatternApprovalRequiredValues.Variation,
            varSubOptions: 'VariationtoanExistingCoA',
            instrumentCategory: 'mass',
            instrumentType: 'balance',
            instrumentCategoryLookup: [{ id: 'mass', label: 'Mass' }],
            instrumentTypeLookup: [
              { id: 'balance', label: 'Analytical balance', parentId: 'mass' },
            ],
          },
          supportingDocuments: { form: { documents: [] } },
        },
      },
    },
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(
      canvas.getByRole('button', { name: 'Application details' }),
    );
    await expect(
      await canvas.findByText('Variation or request a minor edit'),
    ).toBeVisible();
    await expect(canvas.getByText('Analytical balance')).toBeVisible();
    await expect(
      canvas.getByText(/1 Main Street,\s+Sydney NSW 2000/),
    ).toBeVisible();
  },
});

export const EmptyCertificateAndOtherTitleDetails = meta.story({
  parameters: {
    portal: {
      rhf: {
        defaultValues: {
          organisationAndContact: {
            isManufacturer: 'Yes',
            isPrincipalContact: 'No',
            isPrincipalInvoiceContact: 'Yes',
            contact: { title: Title.Other, firstName: 'Jordan' },
          },
          applicationAndInstrument: {
            patternApprovalType: PatternApprovalRequiredValues.NewCertificate,
          },
          supportingDocuments: { form: { documents: [] } },
        },
      },
    },
  },
  play: async ({ canvas, userEvent }) => {
    const organisationDetails = canvas.getByRole('button', {
      name: 'Organisation details',
    });
    if (organisationDetails.getAttribute('aria-expanded') !== 'true') {
      await userEvent.click(organisationDetails);
    }
    await expect(organisationDetails).toHaveAttribute('aria-expanded', 'true');
    await expect(await canvas.findByText('Title, if "Other"')).toBeVisible();

    const applicationDetails = canvas.getByRole('button', {
      name: 'Application details',
    });
    if (applicationDetails.getAttribute('aria-expanded') !== 'true') {
      await userEvent.click(applicationDetails);
    }
    await expect(applicationDetails).toHaveAttribute('aria-expanded', 'true');
    await expect(await canvas.findByText('Application type')).toBeVisible();
    await expect(await canvas.findByText('Not selected')).toBeVisible();
  },
});
