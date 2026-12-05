import preview from '../../../../../../.storybook/preview';
import { expect, within } from 'storybook/test';
import { withPortalProviders } from '../../../../storybook/storybookHarness';
import RhfContactDetails from '.';

const contactValues = {
  title: 'Ms',
  firstName: 'Taylor',
  lastName: 'Nguyen',
  role: 'Laboratory Manager',
  email: 'taylor.nguyen@example.com',
  phone: '02 1234 5678',
  mobile: '0400 000 000',
};

const meta = preview.meta({
  component: RhfContactDetails,
  decorators: [withPortalProviders],
  parameters: {
    layout: 'padded',
    portal: {
      rhf: { defaultValues: { contact: contactValues } },
    },
  },
  args: { name: 'contact' },
});

export const EditFields = meta.story({
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await expect(canvas.getByLabelText('First name')).toBeVisible();
    await expect(canvas.getByLabelText('Business phone')).toBeVisible();
  },
});

export const SummaryWithoutContact = meta.story({
  args: { isSummary: true },
  parameters: {
    portal: { rhf: { defaultValues: { contact: '' } } },
  },
  play: async ({ canvasElement }) => {
    await expect(
      within(canvasElement).getByText('No details added'),
    ).toBeVisible();
  },
});

export const SummaryWithEmptyTitle = meta.story({
  args: { isSummary: true },
  parameters: {
    portal: {
      rhf: { defaultValues: { contact: { ...contactValues, title: '' } } },
    },
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await expect(canvas.getByText('Taylor')).toBeVisible();
  },
});

export const SummaryWithNamedContact = meta.story({
  args: { isSummary: true },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await expect(canvas.getByText('Taylor')).toBeVisible();
    await expect(canvas.getAllByText('Title (optional)')).toHaveLength(1);
  },
});
