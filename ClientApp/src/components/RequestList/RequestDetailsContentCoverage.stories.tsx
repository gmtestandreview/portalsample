import preview from '../../../../.storybook/preview';
import { expect } from 'storybook/test';
import type { RequestForQuoteDto } from '../../api/web-api-client';
import RequestDetailsContent from './RequestDetailsContent';

const request: RequestForQuoteDto = {
  manufacturer: 'Example Instruments',
  model: 'Model 10',
  serialNumber: 'SER-10',
  description: 'Bench scale',
  measurementCategory: 'Mass',
  artefactType: 'Scale',
  contactDetails: {},
};

const meta = preview.meta({
  component: RequestDetailsContent,
  tags: ['!autodocs'],
});

export const CoversDisplayLabelsAndEmptyOptionalFields = meta.story({
  render: () => (
    <>
      <RequestDetailsContent
        requestForQuote={request}
        sourceReferenceId='INSTRUMENT-REF'
        display='instrument'
      />
      <RequestDetailsContent
        requestForQuote={request}
        sourceReferenceId='REQUEST-REF'
        display='request'
      />
      <RequestDetailsContent
        requestForQuote={{
          ...request,
          serialNumber: undefined,
          description: '',
        }}
        sourceReferenceId={undefined}
        display='instrument'
      />
    </>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByText('INSTRUMENT-REF')).toBeVisible();
    await expect(canvas.getByText('REQUEST-REF')).toBeVisible();
    await expect(canvas.getAllByText('Example Instruments')).toHaveLength(3);
    await expect(canvas.getAllByText('Bench scale')).toHaveLength(2);
  },
});
