import { expect, type Page } from '@playwright/test';
import type { DataTable } from 'playwright-bdd';
import { Given, Then, When } from '../../support/fixtures';
import { selectReactAriaOption } from '../../support/reactAriaSelect';

const stepLocations = new Map([
  ['Organisation details', 'organisation-details'],
  ['Application details', 'application-details'],
  ['Supporting documents', 'supporting-documents'],
  ['Summary and submit', 'summary'],
]);

const waitForAppReady = async (page: Page) => {
  await page.waitForLoadState('domcontentloaded');
  await page
    .waitForLoadState('networkidle', { timeout: 3000 })
    .catch(() => undefined);
};

Given(
  String.raw`the user is on the pattern\/type approval dashboard`,
  async ({ page }) => {
    await page.goto('/dashboard-ta');
    await waitForAppReady(page);

    await expect(page).toHaveURL(/\/dashboard-ta$/);
    await expect(
      page.getByRole('heading', { name: /manage pattern\/type approval/i }),
    ).toBeVisible();
  },
);

When(
  String.raw`the applicant starts a new pattern\/type approval application`,
  async ({ page }) => {
    await expect(page.getByRole('tabpanel', { name: 'Drafts' })).toBeVisible();
    const newApplicationLink = page.getByRole('link', {
      name: 'New application',
      exact: true,
    });
    await newApplicationLink.click();
    await expect(page).toHaveURL(/\/ta\/type-approval-create-pre$/);
  },
);

Then(
  String.raw`the pattern\/type approval pre-application guidance is displayed`,
  async ({ page }) => {
    await expect(page).toHaveURL(/\/ta\/type-approval-create-pre$/);
    await expect(
      page.getByRole('heading', {
        name: 'Application for Pattern/type approval',
      }),
    ).toBeVisible();
  },
);

When('the applicant begins the application', async ({ page }) => {
  await page
    .getByRole('button', { name: 'Start application', exact: true })
    .click();
  await waitForAppReady(page);
});

Then(
  'the type-approval step {string} is displayed',
  async ({ page }, title: string) => {
    const location = stepLocations.get(title);
    if (!location) {
      throw new Error(`Unsupported type-approval step: ${title}`);
    }

    await expect(page.getByTestId('form')).toBeVisible({ timeout: 15_000 });
    await expect(page).toHaveURL((url) => {
      const segments = url.pathname.split('/').filter(Boolean);
      return (
        segments.length === 3 &&
        segments[0] === 'ta' &&
        segments[2] === location
      );
    });
    await expect
      .poll(async () =>
        (await page.getByRole('heading', { level: 1 }).allInnerTexts()).some(
          (heading) => heading.toLowerCase().includes(title.toLowerCase()),
        ),
      )
      .toBe(true);
  },
);

When(
  'the applicant confirms the organisation and contact details',
  async ({ page }) => {
    await page.getByTestId('save-and-next-button').click();
  },
);

When(
  'the applicant provides new-certificate application details:',
  async ({ page }, dataTable: DataTable) => {
    const values = dataTable.rowsHash();
    const instrumentCategory = values['Instrument category'];
    const instrumentType = values['Instrument type'];
    const instrumentMake = values['Instrument make'];
    const model = values['Model'];
    const summary = values['Summary'];

    if (
      instrumentCategory === undefined ||
      instrumentType === undefined ||
      instrumentMake === undefined ||
      model === undefined ||
      summary === undefined
    ) {
      throw new Error('The type-approval details table is incomplete');
    }

    await page
      .getByLabel('New Certificate of Approval (CoA)', { exact: true })
      .check();
    await page
      .getByRole('group', { name: 'Select all that apply' })
      .getByText(/^NMI Pattern Approval Certificate/)
      .click();
    await selectReactAriaOption(
      page,
      'Select the category of your instrument',
      instrumentCategory,
    );
    await selectReactAriaOption(
      page,
      'Select the type of your instrument',
      instrumentType,
    );
    await page.getByLabel('Instrument make (optional)').fill(instrumentMake);
    await page.getByLabel('Model (optional)').fill(model);
    await page.getByLabel('Summary of application').fill(summary);
    await page.getByTestId('save-and-next-button').click();
  },
);

When(
  'the applicant uploads {string} as a {string}',
  async ({ page }, fileName: string, category: string) => {
    await page
      .getByLabel('click browse files to choose uploads', { exact: true })
      .setInputFiles({
        name: fileName,
        mimeType: 'application/pdf',
        buffer: Buffer.from('%PDF-1.4 type approval evidence'),
      });

    await expect(page.getByText(fileName, { exact: true })).toBeVisible();

    await selectReactAriaOption(page, 'Category', category);
    await page.getByTestId('save-and-next-button').click();
  },
);

When(
  'the applicant accepts the declarations and submits the application',
  async ({ page }) => {
    await page
      .getByText(
        'I have read NMI P 106 (approval and certification procedures)',
        { exact: true },
      )
      .click();
    await page
      .getByText(
        'I have read and accept the terms and conditions associated with this application',
        { exact: true },
      )
      .click();
    await page
      .getByText(
        'I declare that the measuring Instrument has been designed and contracted to the relevant Australian safety standards and, where appropriate, that the measuring Instrument complies with the relevant safety test scheme',
        { exact: true },
      )
      .click();
    await page.getByTestId('save-and-next-button').click();
    await page
      .getByRole('dialog')
      .getByRole('button', { name: 'Yes, submit', exact: true })
      .click();
  },
);

Then(
  'the type-approval submission success page is displayed',
  async ({ page }) => {
    await expect(page).toHaveURL(
      /\/ta\/type-approval-success\/PA-2026-000002$/,
    );
    await expect(
      page.getByRole('heading', {
        name: 'Your application has been submitted',
      }),
    ).toBeVisible();
  },
);

When(
  String.raw`the applicant returns to the pattern\/type approval dashboard`,
  async ({ page }) => {
    await page
      .getByRole('button', { name: 'Go to dashboard', exact: true })
      .click();
    await waitForAppReady(page);
  },
);

Then(
  'submitted type-approval application {string} appears',
  async ({ page }, referenceId: string) => {
    await expect(page).toHaveURL(/\/dashboard-ta$/);
    await expect(
      page
        .getByRole('tabpanel', { name: 'Applications' })
        .locator(`#RefId-${referenceId}`),
    ).toBeVisible();
  },
);

Given(
  'submitted type-approval application {string} is available',
  async ({ page }, referenceId: string) => {
    await page.getByRole('tab', { name: 'Applications', exact: true }).click();

    await expect(
      page
        .getByRole('tabpanel', { name: 'Applications' })
        .locator(`#RefId-${referenceId}`),
    ).toBeVisible();
  },
);

When(
  'the applicant opens the submitted type-approval application',
  async ({ page }) => {
    await page
      .getByRole('tabpanel', { name: 'Applications' })
      .getByRole('button', { name: 'View application details', exact: true })
      .first()
      .click();
  },
);

Then('its application details are displayed', async ({ page }) => {
  await expect(page).toHaveURL(/\/ta\/PA-2026-000001\/manage$/);
  await expect(
    page.getByRole('heading', { name: 'Record of application submitted' }),
  ).toBeVisible();
});

When('the applicant views its documents', async ({ page }) => {
  await page.getByRole('tab', { name: 'Documents', exact: true }).click();
});

Then('document {string} is displayed', async ({ page }, fileName: string) => {
  await expect(
    page
      .getByRole('tabpanel', { name: 'Documents' })
      .getByText(fileName, { exact: true }),
  ).toBeVisible();
});

When(
  'the applicant sends the message {string}',
  async ({ page }, message: string) => {
    await page.getByRole('tab', { name: 'Messages', exact: true }).click();
    await page.getByRole('textbox', { name: 'Message NMI' }).fill(message);
    await page.getByRole('button', { name: 'Send', exact: true }).click();
  },
);

Then('the message appears in the application thread', async ({ page }) => {
  await expect(
    page.getByText('Please confirm that the certificate was received.', {
      exact: true,
    }),
  ).toBeVisible();
});

When(
  'the applicant chooses the new-certificate application option',
  async ({ page }) => {
    await page
      .getByRole('group', { name: 'Select all that apply' })
      .getByText(/^NMI Pattern Approval Certificate/)
      .click();
  },
);
