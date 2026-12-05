import preview from '../../../../.storybook/preview';
import { expect } from 'storybook/test';
import { AbnLookupPrototype } from './AbnLookupPrototype';

const meta = preview.meta({ component: AbnLookupPrototype });

export const EditsPostalAddress = meta.story({
  args: { scenario: 'activeMatch' },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Look up ABN' }));
    const postalAddress = await canvas.findByRole('textbox', {
      name: 'Postal address',
    });
    await userEvent.type(postalAddress, 'PO Box 73');
    await expect(postalAddress).toHaveValue('PO Box 73');
  },
});
