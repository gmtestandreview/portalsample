import preview from '../../../../.storybook/preview';
import { expect } from 'storybook/test';
import ContactInfoAlert from './ContactInfoAlert';

const meta = preview.meta({
  title: 'Routes/Common/ContactInfoAlert',
  component: ContactInfoAlert,
});

export const ContactDetails = meta.story({
  args: {
    children: (
      <>
        <p className='mb-0'>
          <strong>Important information</strong>
        </p>
        <p>Your contact details are saved for future portal requests.</p>
      </>
    ),
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('status')).toBeVisible();
    await expect(canvas.getByText('Important information')).toBeVisible();
    await expect(
      canvas.getByText(
        'Your contact details are saved for future portal requests.',
      ),
    ).toBeVisible();
  },
});
