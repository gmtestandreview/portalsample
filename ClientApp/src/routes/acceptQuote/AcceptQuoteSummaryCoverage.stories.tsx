import preview from '../../../../.storybook/preview';
import { expect } from 'storybook/test';
import { ReportAddressTypeValues } from '../../api/web-api-client';
import type {
  AddressDetailsDto,
  ContactDto,
  SummaryAndAcceptStep,
} from '../../api/web-api-client';
import { toState } from '../../utils/apiEnumMappings';
import ContactBlockSummary from './summary/ContactBlockSummary';
import OptionSummary from './summary/OptionSummary';
import ReportRecipientSummary from './summary/ReportRecipientSummary';

const EMPTY_TITLE_CONTACT = { title: '' } as unknown as ContactDto;
const EMPTY_LOADED_CONTACT = '' as unknown as ContactDto;

const address: AddressDetailsDto = {
  line1: '12 Sample Street',
  suburb: 'Canberra',
  state: toState('ACT'),
  postcode: '2600',
};

const values: SummaryAndAcceptStep = {
  reportRecipient: { organisationName: 'Storybook recipient' },
};

const meta = preview.meta({
  component: () => <p>Accept quote summary values.</p>,
  parameters: { layout: 'padded' },
});

export const CoversSummaryValueEdges = meta.story({
  render: () => (
    <>
      <ContactBlockSummary
        name='reportRecipient.contact'
        contact={EMPTY_LOADED_CONTACT}
        hideTitleOther={false}
      />
      <ContactBlockSummary
        name='paymentDetails.contact'
        contact={EMPTY_TITLE_CONTACT}
        hideTitleOther={false}
      />
      <OptionSummary
        legend='No answer'
        id='no-answer'
        value={undefined}
        options={[{ label: 'Yes', value: 'yes' }]}
      />
      <OptionSummary
        legend='Unknown answer'
        id='unknown-answer'
        value='unknown'
        options={[{ label: 'Yes', value: 'yes' }]}
      />
      <OptionSummary
        legend='Known answer'
        id='known-answer'
        value='yes'
        options={[{ label: 'Yes', value: 'yes' }]}
      />
      <ReportRecipientSummary
        values={values}
        hidden={{}}
        reportAddressType={ReportAddressTypeValues.Other}
        streetAddress={undefined}
        postalAddress={undefined}
      />
      <ReportRecipientSummary
        values={values}
        hidden={{}}
        reportAddressType={ReportAddressTypeValues.BusinessAddress}
        streetAddress={address}
        postalAddress={undefined}
      />
      <ReportRecipientSummary
        values={values}
        hidden={{}}
        reportAddressType={ReportAddressTypeValues.PostalAddress}
        streetAddress={undefined}
        postalAddress={address}
      />
    </>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getAllByText('No details added')).toHaveLength(8);
    await expect(canvas.queryByText('No answer')).toBeNull();
    await expect(canvas.getAllByText('Yes').length).toBeGreaterThan(0);
    await expect(canvas.getAllByText(/12 Sample Street/)).toHaveLength(2);
    await expect(canvas.getAllByText('Storybook recipient')).toHaveLength(3);
  },
});
