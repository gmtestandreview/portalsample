import { expect } from '@playwright/test';
import { Given, Then, When } from '../support/fixtures';
import { waitForAppReady } from './common.steps';
import {
  buildAbnLookupRecord,
  requireAbnLookupRecord,
} from '../support/scenario-state';

Given(
  'an ABR record has a current entity name different from the saved organisation name',
  ({ scenarioState }) => {
    scenarioState.abnLookupRecord = buildAbnLookupRecord(
      'NMI Services Pty Ltd',
      'Active',
    );
  },
);

Then(
  'the saved and ABR entity names are shown for review',
  async ({ page, scenarioState }) => {
    const record = requireAbnLookupRecord(scenarioState);
    await expect(page.getByLabel('Entity name', { exact: true })).toHaveValue(
      'Test Organisation',
    );
    await expect(
      page.getByRole('button', { name: record.entityName, exact: false }),
    ).toBeVisible();
  },
);

When('the user confirms the ABR entity name', async ({ page }) => {
  await page
    .getByRole('button', { name: 'Confirm ABR entity name', exact: true })
    .click();
});

Then(
  'the organisation is saved with the confirmed name and ABN status',
  ({ scenarioState }) => {
    const record = requireAbnLookupRecord(scenarioState);
    expect(scenarioState.lastAccountSubmission).toMatchObject({
      formStep: {
        name: record.entityName,
        abnLookupStatus: record.abnStatus,
      },
    });
  },
);

Given(
  'the user opens organisation {int} for editing',
  async ({ page }, id: number) => {
    await page.goto(`/update-organisation/${id}`);

    await expect(
      page.getByRole('heading', {
        name: 'Organisation',
        exact: true,
      }),
    ).toBeVisible();
  },
);

Given('the user opens their contact details for editing', async ({ page }) => {
  await page.goto('/update-contact');

  await expect(
    page.getByRole('heading', {
      name: 'My contact details',
      exact: true,
    }),
  ).toBeVisible();
});

Given('the user opens the add branch form', async ({ page }) => {
  await page.goto('/add-branch');

  await expect(
    page
      .getByText('Add branch or location', {
        exact: true,
      })
      .first(),
  ).toBeVisible();
});

When(
  'the user changes the business website to {string}',
  async ({ page }, value: string) => {
    await page
      .getByLabel('Business website address (optional)', {
        exact: true,
      })
      .fill(value);
  },
);

When(
  'the user changes the business phone to {string}',
  async ({ page }, value: string) => {
    await page.getByLabel('Business phone', { exact: true }).fill(value);
  },
);

When(
  'the user enters branch name {string}',
  async ({ page }, value: string) => {
    await page
      .getByLabel('Branch or Location name (optional)', {
        exact: true,
      })
      .fill(value);
  },
);

When('the user submits the account maintenance form', async ({ page }) => {
  await page
    .getByRole('button', { name: 'Save and close', exact: true })
    .click();
  await page
    .getByRole('dialog')
    .getByRole('button', {
      name: 'Yes, submit',
      exact: true,
    })
    .click();
  await waitForAppReady(page);
});

Then(
  'the success notification {string} is displayed',
  async ({ page }, message: string) => {
    await expect(
      page.getByRole('alert').filter({
        hasText: message,
      }),
    ).toBeVisible();
  },
);

Then(
  'the error notification {string} is displayed',
  async ({ page }, message: string) => {
    await expect(
      page.getByRole('alert').filter({
        hasText: message,
      }),
    ).toBeVisible();
  },
);

Then('the branch selector is displayed', async ({ page }) => {
  await expect(
    page.getByRole('dialog', { name: 'Manage your branch or location' }),
  ).toContainText('Manage your branch or location');
});
