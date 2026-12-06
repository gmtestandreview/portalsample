import type { Page } from '@playwright/test';

/** Chooses an option from the labelled React Aria select trigger. */
export const selectReactAriaOption = async (
  page: Page,
  label: string,
  option: string,
) => {
  await page.getByLabel(label, { exact: true }).click();
  await page.getByRole('option', { name: option, exact: true }).click();
};
