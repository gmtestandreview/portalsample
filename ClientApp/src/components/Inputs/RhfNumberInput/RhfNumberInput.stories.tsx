import preview from '../../../../../.storybook/preview';
import { within, expect, userEvent } from 'storybook/test';
import RhfNumberInput from '.';
import { withPortalProviders } from '../../../storybook/storybookHarness';
import { getPhoneNumberFormat } from './phoneFormat';

/**
 * React Hook Form counterpart of `NumberInput`. It must render inside a
 * `FormProvider`; the portal harness supplies one through the `portal.rhf`
 * story parameter.
 */
const meta = preview.meta({
  title: 'Components/Inputs/RhfNumberInput',
  component: RhfNumberInput,
  decorators: [withPortalProviders],
  parameters: {
    layout: 'padded',
    portal: {
      rhf: { defaultValues: { carrierContactPhone: '' } },
    },
  },
  args: {
    label: 'Carrier contact phone (optional)',
    name: 'carrierContactPhone',
    format: 'checkPhoneFormat',
  },
});

export const Phone = meta.story({
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const user = userEvent.setup();
    const input = canvas.getByLabelText('Carrier contact phone (optional)');

    await user.type(input, '0291234567');

    await expect(
      canvas.getByLabelText('Carrier contact phone (optional)'),
    ).toHaveValue('02 9123 4567');

    const phoneFormats = [
      getPhoneNumberFormat(null),
      getPhoneNumberFormat('0412345678'),
      getPhoneNumberFormat('1800123456'),
      getPhoneNumberFormat('1300123456'),
      getPhoneNumberFormat('131234'),
      getPhoneNumberFormat('1312345'),
    ];
    await expect(phoneFormats).toEqual([
      '## #### ####',
      '#### ### ###',
      '#### ### ###',
      '#### ### ###',
      '## ## ##',
      '## #### ####',
    ]);
  },
});

export const Summary = meta.story({
  args: { isSummary: true },
  parameters: {
    portal: {
      rhf: { defaultValues: { carrierContactPhone: '0291234567' } },
    },
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await expect(canvas.queryByRole('textbox')).not.toBeInTheDocument();
    await expect(
      canvas.getByText('Carrier contact phone (optional)'),
    ).toBeInTheDocument();
  },
});
