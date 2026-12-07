import preview from '../../../../../.storybook/preview';
import { expect } from 'storybook/test';
import { ReturnAddressTypeValues, State } from '../../../api/web-api-client';
import type {
  AddressDetailsDto,
  DeliveryAndReturnStep,
} from '../../../api/web-api-client';
import type { AcceptQuoteSummarySectionProps } from './types';
import DeliveryAndReturnSummary from './DeliveryAndReturnSummary';

interface StoryProps extends AcceptQuoteSummarySectionProps {
  deliveryAndReturnStep: DeliveryAndReturnStep | undefined;
  postalAddress: AddressDetailsDto | undefined;
  streetAddress: AddressDetailsDto | undefined;
}

const SummaryHarness = (props: StoryProps) => (
  <DeliveryAndReturnSummary {...props} />
);

const streetAddress: AddressDetailsDto = {
  line1: '100 Example Street',
  suburb: 'Canberra',
  state: State.ACT,
  postcode: '2601',
};

const meta = preview.meta({
  component: SummaryHarness,
  args: {
    deliveryAndReturnStep: undefined,
    hidden: {},
    postalAddress: undefined,
    streetAddress: undefined,
    values: {},
  },
});

export const BusinessAddress = meta.story({
  args: {
    deliveryAndReturnStep: {
      returnAddressType: ReturnAddressTypeValues.BusinessAddress,
      returnOrganisationName: 'Example Instruments',
    },
    streetAddress,
  },
  play: async ({ canvas }) => {
    await expect(
      canvas.getByText('Example Instruments', { exact: true }),
    ).toBeVisible();
    await expect(
      canvas.getByText(/100 Example Street, Canberra ACT 2601/),
    ).toBeVisible();
  },
});

export const PostalAddressUsesOrganisationStreetWhenShared = meta.story({
  args: {
    deliveryAndReturnStep: {
      returnAddressType: ReturnAddressTypeValues.PostalAddress,
      rfqOrganisation: { postalAddressSameAsStreetAddress: true },
    },
    streetAddress,
    postalAddress: { ...streetAddress, line1: 'PO Box 22' },
  },
  play: async ({ canvas }) => {
    await expect(
      canvas.getByText(/100 Example Street, Canberra ACT 2601/),
    ).toBeVisible();
  },
});

export const PostalAddressUsesPostalAddressWhenDifferent = meta.story({
  args: {
    deliveryAndReturnStep: {
      returnAddressType: ReturnAddressTypeValues.PostalAddress,
      rfqOrganisation: { postalAddressSameAsStreetAddress: false },
    },
    streetAddress,
    postalAddress: { ...streetAddress, line1: 'PO Box 22' },
  },
  play: async ({ canvas }) => {
    await expect(
      canvas.getByText(/PO Box 22, Canberra ACT 2601/),
    ).toBeVisible();
  },
});

export const OtherAddress = meta.story({
  args: {
    deliveryAndReturnStep: {
      returnAddressType: ReturnAddressTypeValues.Other,
      returnAddress: { ...streetAddress, line1: '4 Sample Road' },
    },
  },
  play: async ({ canvas }) => {
    await expect(
      canvas.getByText(/4 Sample Road, Canberra ACT 2601/),
    ).toBeVisible();
  },
});

export const UnknownAddressTypeHidesAddressSection = meta.story({
  args: { deliveryAndReturnStep: {} },
  play: async ({ canvas }) => {
    await expect(
      canvas.queryByRole('heading', {
        name: 'Instrument/artefact return address',
      }),
    ).not.toBeInTheDocument();
  },
});

export const MissingBusinessAddressOmitsAddress = meta.story({
  args: {
    deliveryAndReturnStep: {
      returnAddressType: ReturnAddressTypeValues.BusinessAddress,
    },
  },
  play: async ({ canvas }) => {
    const organisationLabel = canvas.getByText(
      'Return organisation name (optional)',
    );
    await expect(organisationLabel.nextElementSibling).toHaveTextContent('-');
    await expect(canvas.queryByText('Return address')).not.toBeInTheDocument();
  },
});

export const IncompleteBusinessAddressShowsFallback = meta.story({
  args: {
    deliveryAndReturnStep: {
      returnAddressType: ReturnAddressTypeValues.BusinessAddress,
    },
    streetAddress: {},
  },
  play: async ({ canvas }) => {
    const organisationLabel = canvas.getByText(
      'Return organisation name (optional)',
    );
    await expect(organisationLabel.nextElementSibling).toHaveTextContent('-');
    await expect(canvas.getByText('No Address Found')).toBeVisible();
  },
});
