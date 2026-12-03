import { expect } from '@playwright/test';
import { Given, Then, When } from '../support/fixtures';
import {
  disableMockAuthenticationReseed,
  expireMockAuthentication,
  installMockAuthentication,
} from '../support/mock-authentication';
import { installMockApi } from '../support/mock-api';
import { waitForAppReady } from './common.steps';
import { failureKey } from '../support/mock-failure';
import {
  buildAbnLookupRecord,
  requireAbnLookupRecord,
} from '../support/scenario-state';

Given(
  'an active ABR record exists for the account ABN with entity name {string}',
  ({ scenarioState }, entityName: string) => {
    scenarioState.abnLookupRecord = buildAbnLookupRecord(entityName, 'Active');
  },
);

Given(
  'the ABR record includes postal address {string}',
  ({ scenarioState }, postalAddress: string) => {
    const record = requireAbnLookupRecord(scenarioState);
    scenarioState.abnLookupRecord = { ...record, postalAddress };
  },
);

Given(
  'a cancelled ABR record exists for the account ABN',
  ({ scenarioState }) => {
    scenarioState.abnLookupRecord = buildAbnLookupRecord(
      'NMI Services Pty Ltd',
      'Cancelled',
    );
  },
);

Given('ABR Lookup is unavailable', ({ scenarioState }) => {
  scenarioState.abnLookupUnavailable = true;
});

Then(
  'the current entity name and ABN status are displayed',
  async ({ page, scenarioState }) => {
    const record = requireAbnLookupRecord(scenarioState);
    await expect(page.getByLabel('Entity name', { exact: true })).toHaveValue(
      record.entityName,
    );
    await expect(
      page.getByText(record.abnStatus, { exact: true }),
    ).toBeVisible();
  },
);

Then(
  'the postal address is offered as a suggestion',
  async ({ page, scenarioState }) => {
    const address = requireAbnLookupRecord(scenarioState).postalAddress;
    if (!address) {
      throw new Error('This ABR record has no postal address suggestion.');
    }

    await expect(
      page.getByRole('button', { name: address, exact: false }),
    ).toBeVisible();
  },
);

When('the user confirms the registered entity name', async ({ page }) => {
  await page
    .getByRole('button', { name: 'Confirm ABR entity name', exact: true })
    .click();
});

When(
  'the user accepts the postal address suggestion',
  async ({ page, scenarioState }) => {
    const address = requireAbnLookupRecord(scenarioState).postalAddress;
    if (!address) {
      throw new Error('This ABR record has no postal address suggestion.');
    }

    await page.getByRole('button', { name: address, exact: false }).click();
  },
);

Then(
  "the signed-in user's contact details are prefilled",
  async ({ page, scenarioState }) => {
    await expect(page.getByLabel('First name', { exact: true })).toHaveValue(
      'Test',
    );
    await expect(page.getByLabel('Last name', { exact: true })).toHaveValue(
      'User',
    );
    await expect(page.getByLabel('Email address', { exact: true })).toHaveValue(
      scenarioState.email,
    );
  },
);

Then('a cancelled ABN warning is displayed', async ({ page }) => {
  await expect(
    page.getByRole('alert').filter({ hasText: /cancelled ABN/i }),
  ).toBeVisible();
});

When('the user acknowledges the cancelled ABN', async ({ page }) => {
  await page
    .getByRole('checkbox', { name: /acknowledge.*cancelled ABN/i })
    .check();
});

Then('the entity name can be entered manually', async ({ page }) => {
  await expect(page.getByLabel('Entity name', { exact: true })).toBeEditable();
});

When(
  'the user enters entity name {string}',
  async ({ page }, entityName: string) => {
    await page.getByLabel('Entity name', { exact: true }).fill(entityName);
  },
);

Given(
  'a first-time user is signed in as {string}',
  async ({ page, scenarioState }, email: string) => {
    Object.assign(scenarioState, {
      email,
      acceptedTerms: false,
      accountCreationCompleted: false,
      accountContactCompleted: false,
      defaultOrganisationId: 1,
    });
    await installMockAuthentication(page, scenarioState);
    await installMockApi(page, scenarioState);
    await page.goto('/create-account', { waitUntil: 'domcontentloaded' });
    await waitForAppReady(page);
  },
);

Given('the terms of use dialog is displayed', async ({ page }) => {
  await expect(
    page.getByTestId('prompt-termsandcondition-modal'),
  ).toBeVisible();
});

Given('the user has accepted the terms of use', async ({ page }) => {
  const termsDialog = page.getByRole('dialog');

  await expect(termsDialog).toBeVisible();

  await termsDialog.getByTestId('agree-continue-button').click();

  await expect(termsDialog).toHaveCount(0);
});

Given('the organisation form is displayed', async ({ page }) => {
  await expect(page).toHaveURL(/\/create-account/);
  await expect(
    page.getByRole('heading', { name: 'Organisation', exact: true }),
  ).toBeVisible();
});

When('the user submits the organisation form', async ({ page }) => {
  await page
    .getByRole('button', { name: 'Create account', exact: true })
    .click();
  await page
    .getByRole('dialog')
    .getByRole('button', { name: 'Yes, submit', exact: true })
    .click();
  await waitForAppReady(page);
});

When('the user submits the contact form', async ({ page }) => {
  await page
    .getByRole('button', { name: 'Create account', exact: true })
    .click();
  await page
    .getByRole('dialog')
    .getByRole('button', { name: 'Yes, submit', exact: true })
    .click();
  await waitForAppReady(page);
});

When('the authentication session expires', async ({ page, scenarioState }) => {
  scenarioState.authenticated = false;
  if (scenarioState.activeReferenceId) {
    scenarioState.failures.set(
      failureKey(
        'PUT',
        `/api/request-for-quote/${scenarioState.activeReferenceId}/instrument-and-request`,
      ),
      { status: 401 },
    );
    await disableMockAuthenticationReseed(page);
    return;
  }
  await expireMockAuthentication(page);
});

When('the user refreshes the page', async ({ page }) => {
  await page.reload();
  await waitForAppReady(page);
});

Then('the organisation form remains displayed', async ({ page }) => {
  await expect(page).toHaveURL(/\/create-account/);
  await expect(
    page.getByRole('heading', { name: 'Organisation', exact: true }),
  ).toBeVisible();
  await expect(page.getByTestId('prompt-termsandcondition-modal')).toHaveCount(
    0,
  );
});

Then('the contact form is displayed', async ({ page }) => {
  await expect(page).toHaveURL(/\/create-contact/);
  await expect(
    page.getByRole('heading', { name: 'My contact details', exact: true }),
  ).toBeVisible();
});

Then('the completed account dashboard is displayed', async ({ page }) => {
  await expect(page).toHaveURL(/\/dashboard$/);
  await expect(
    page.getByRole('heading', { name: /currently managing/i }),
  ).toBeVisible();
});

Then('the sign-in page is displayed', async ({ page }) => {
  await expect
    .poll(async () => {
      if (/login\.microsoftonline\.com|b2clogin\.com/.test(page.url())) {
        return true;
      }

      return (
        page.url() === 'http://localhost:3000/' &&
        (await page.getByRole('link', { name: /^Log in/ }).isVisible())
      );
    })
    .toBe(true);
});

When('the user clears the contact first name', async ({ page }) => {
  await page.getByLabel('First name', { exact: true }).fill('');
});
