/**
 * Shared helpers for Storybook BDD step definitions.
 *
 * Extracted to keep storybook.steps.ts below the Lizard NLOC threshold and
 * to co-locate navigation utilities with the other support modules in this
 * directory.
 */

import process from 'node:process';
import { expect, type FrameLocator, type Page } from '@playwright/test';
import { resolveStorybookTestTarget } from '../../../.storybook/storybook-test-target';

const storybookTestURL = process.env['STORYBOOK_TEST_URL'];
const storybookServerMode = process.env['STORYBOOK_TEST_SERVER_MODE'];
const storybookTarget = resolveStorybookTestTarget({
  ...(storybookTestURL === undefined ? {} : { url: storybookTestURL }),
  ...(storybookServerMode === undefined
    ? {}
    : { serverMode: storybookServerMode }),
  ci: Boolean(process.env['CI']),
});

export const STORYBOOK_BASE = storybookTarget.baseURL;
const STORYBOOK_PREVIEW_IFRAME_SELECTOR = '#storybook-preview-iframe';

/** Storybook's cold Vite compilation can take several dozen seconds. */
export const STORY_RENDER_TIMEOUT_MS = 60_000;

export function storybookPreviewFrame(page: Page): FrameLocator {
  return page.frameLocator(STORYBOOK_PREVIEW_IFRAME_SELECTOR);
}

/** Switch the manager's preview iframe to a story and wait for it to render. */
export async function loadStoryIframe(page: Page, storyId: string) {
  const storybookStoryURL = new URL(STORYBOOK_BASE);
  storybookStoryURL.searchParams.set('path', `/story/${storyId}`);

  await page.goto(storybookStoryURL.toString());

  const previewIframe = page.locator(STORYBOOK_PREVIEW_IFRAME_SELECTOR);

  await expect(page.getByRole('heading', { name: 'Storybook' })).toBeVisible({
    timeout: STORY_RENDER_TIMEOUT_MS,
  });
  await expect(previewIframe).toBeVisible({
    timeout: STORY_RENDER_TIMEOUT_MS,
  });

  await expect(storybookPreviewFrame(page).locator('body')).toHaveClass(
    /\bsb-show-main\b/u,
    {
      timeout: STORY_RENDER_TIMEOUT_MS,
    },
  );
}

/** Navigate directly to a Storybook docs iframe and wait for Docs to render. */
export async function loadDocsIframe(page: Page, docsId: string) {
  await page.goto(`${STORYBOOK_BASE}/iframe.html?id=${docsId}&viewMode=docs`);

  await expect(page.locator('body')).toHaveClass(/\bsb-show-main\b/u, {
    timeout: STORY_RENDER_TIMEOUT_MS,
  });
}

export function visibleSource(page: Page) {
  return page.locator('pre:visible');
}
