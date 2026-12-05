import preview from '../../../../../.storybook/preview';
import { http, HttpResponse } from 'msw/http';
import { expect, within } from 'storybook/test';
import { BranchSelectionModalMode } from './enums';
import BranchSelectorModal from '.';
import {
  mockAccountDetails,
  modalsMetaOptions,
} from '../../../storybook/modalsStoryHelpers';

const meta = preview.meta({
  component: BranchSelectorModal,
  tags: ['!autodocs'],
  decorators: modalsMetaOptions.decorators,
  parameters: modalsMetaOptions.parameters,
});

export const HandlesNullBranchList = meta.story({
  parameters: {
    portal: {
      accountDetails: mockAccountDetails,
      initialEntries: ['/branches'],
      modalState: {
        showBranchSelector: true,
        showRFQDeleteModal: false,
        branchSelectionModalMode: BranchSelectionModalMode.SelectAndEditOrg,
      },
    },
  },
  beforeEach: ({ msw }) => {
    msw.use(
      http.get('/api/organisations/byabn', () => HttpResponse.json(null)),
    );
  },
  render: () => <BranchSelectorModal />,
  play: async () => {
    const dialog = await within(document.body).findByRole('dialog', {
      name: /manage your branch or location/iu,
    });
    await expect(
      await within(dialog).findByText(/no branch\/locations available/iu),
    ).toBeVisible();
  },
});
