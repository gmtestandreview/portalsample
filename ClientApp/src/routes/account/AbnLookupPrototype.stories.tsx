import { expect, type userEvent as storyUserEvent } from 'storybook/test';
import preview from '../../../../.storybook/preview';
import { AbnLookupPrototype } from './AbnLookupPrototype';

const meta = preview.meta({ component: AbnLookupPrototype });

const LOOK_UP_ABN = { name: 'Look up ABN' };
const CONTINUE = { name: 'Continue' };
const SIMULATED_RESULT = /simulated ABN lookup/i;
const CONTACT_DETAILS = { name: 'Contact details' };
const STREET_ADDRESS = '10 Example Street, Canberra ACT 2601';
const POSTAL_SUGGESTION = 'PO Box 42, Canberra ACT 2601';

async function verifyContinueGate(
  userEvent: Pick<typeof storyUserEvent, 'click'>,
  checkbox: HTMLElement,
  continueButton: HTMLElement,
) {
  await expect(continueButton).toBeDisabled();
  await expect(checkbox).not.toBeChecked();
  await userEvent.click(checkbox);
  await expect(continueButton).toBeEnabled();
}

async function replaceContactValue(
  userEvent: Pick<typeof storyUserEvent, 'clear' | 'type'>,
  field: HTMLElement,
  value: string,
) {
  await userEvent.clear(field);
  await userEvent.type(field, value);
  await expect(field).toHaveValue(value);
}

export const ActiveMatch = meta.story({
  args: { scenario: 'activeMatch' },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', LOOK_UP_ABN));
    await expect(
      await canvas.findByText('Active', { exact: true }),
    ).toBeVisible();
    await expect(canvas.getByText('Example Measurement Pty Ltd')).toBeVisible();
    await expect(canvas.getByText(SIMULATED_RESULT)).toBeVisible();
    await expect(canvas.getByText(POSTAL_SUGGESTION)).toBeVisible();
    await expect(
      canvas.getByRole('textbox', { name: 'Postal address' }),
    ).toHaveValue('');
    await userEvent.click(canvas.getByRole('button', CONTINUE));
    await expect(
      await canvas.findByRole('heading', CONTACT_DETAILS),
    ).toBeVisible();
  },
});

export const ChangedName = meta.story({
  args: { scenario: 'changedName' },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', LOOK_UP_ABN));
    await expect(
      await canvas.findByText('Active', { exact: true }),
    ).toBeVisible();
    await expect(canvas.getByText('Example Calibration Pty Ltd')).toBeVisible();
    await expect(canvas.getByText(SIMULATED_RESULT)).toBeVisible();
    const continueButton = canvas.getByRole('button', CONTINUE);
    const confirmName = canvas.getByRole('checkbox', {
      name: 'Confirm the registry entity name',
    });
    await verifyContinueGate(userEvent, confirmName, continueButton);
    await userEvent.click(continueButton);
    await expect(
      await canvas.findByRole('heading', CONTACT_DETAILS),
    ).toBeVisible();
  },
});

export const CancelledAbn = meta.story({
  args: { scenario: 'cancelled' },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', LOOK_UP_ABN));
    await expect(
      await canvas.findByText('Cancelled', { exact: true }),
    ).toBeVisible();
    await expect(canvas.getByText('Example Measurement Pty Ltd')).toBeVisible();
    await expect(canvas.getByText(SIMULATED_RESULT)).toBeVisible();
    const continueButton = canvas.getByRole('button', CONTINUE);
    const acknowledge = canvas.getByRole('checkbox', {
      name: 'Acknowledge the cancelled ABN',
    });
    await verifyContinueGate(userEvent, acknowledge, continueButton);
    await userEvent.click(continueButton);
    await expect(
      await canvas.findByRole('heading', CONTACT_DETAILS),
    ).toBeVisible();
  },
});

export const UnavailableLookup = meta.story({
  args: { scenario: 'unavailable' },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', LOOK_UP_ABN));
    await expect(
      await canvas.findByText('ABN lookup is unavailable'),
    ).toBeVisible();
    await expect(canvas.getByText(SIMULATED_RESULT)).toBeVisible();
    const entityName = canvas.getByRole('textbox', { name: 'Entity name' });
    const continueButton = canvas.getByRole('button', CONTINUE);
    await expect(entityName).toHaveValue('');
    await expect(continueButton).toBeDisabled();
    await userEvent.type(entityName, 'Example Instruments Pty Ltd');
    await expect(entityName).toHaveValue('Example Instruments Pty Ltd');
    await userEvent.click(continueButton);
    await expect(
      await canvas.findByRole('heading', CONTACT_DETAILS),
    ).toBeVisible();
  },
});

export const UseSuggestedPostalAddress = meta.story({
  args: { scenario: 'activeMatch' },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', LOOK_UP_ABN));
    await expect(await canvas.findByText(POSTAL_SUGGESTION)).toBeVisible();
    const streetAddress = canvas.getByRole('textbox', {
      name: 'Street address',
    });
    const postalAddress = canvas.getByRole('textbox', {
      name: 'Postal address',
    });
    await expect(streetAddress).toHaveValue(STREET_ADDRESS);
    await expect(postalAddress).toHaveValue('');
    await userEvent.click(
      canvas.getByRole('button', { name: 'Use suggested postal address' }),
    );
    await expect(postalAddress).toHaveValue(POSTAL_SUGGESTION);
    await expect(streetAddress).toHaveValue(STREET_ADDRESS);
  },
});

export const EditContactDetails = meta.story({
  args: { scenario: 'activeMatch' },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', LOOK_UP_ABN));
    await userEvent.click(await canvas.findByRole('button', CONTINUE));
    await expect(
      await canvas.findByRole('heading', CONTACT_DETAILS),
    ).toBeVisible();
    const name = canvas.getByRole('textbox', { name: 'Contact name' });
    const email = canvas.getByRole('textbox', { name: 'Email address' });
    const phone = canvas.getByRole('textbox', { name: 'Phone number' });
    await expect(name).toHaveValue('Alex Taylor');
    await expect(email).toHaveValue('alex.taylor@example.com');
    await expect(phone).toHaveValue('02 5550 0100');
    await replaceContactValue(userEvent, name, 'Sam Morgan');
    await replaceContactValue(userEvent, email, 'sam.morgan@example.com');
    await replaceContactValue(userEvent, phone, '02 5550 0101');
  },
});
