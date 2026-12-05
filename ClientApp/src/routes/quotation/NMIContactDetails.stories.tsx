import preview from '../../../../.storybook/preview';
import { expect } from 'storybook/test';
import { requestForQuoteDetailsFixture } from '../../storybook/storybookFixtures';
import NMIContactDetails from './nMIContactDetails';

const meta = preview.meta({ component: NMIContactDetails });

export const ShowsTestOfficerContact = meta.story({
  args: { quotationData: requestForQuoteDetailsFixture },
  play: async ({ canvas }) => {
    await expect(
      canvas.getByText(
        'Contact your NMI test officer if any of the details are not correct before proceeding.',
      ),
    ).toBeVisible();
  },
});
