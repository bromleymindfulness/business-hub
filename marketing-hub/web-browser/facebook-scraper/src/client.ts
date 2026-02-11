/**
 * Wrapper around dev-browser client for Facebook scraping
 */
import { connect as devBrowserConnect, waitForPageLoad } from './dev-browser-client.js';
import type { Page } from 'playwright';

export interface FacebookClient {
  page: Page;
  disconnect: () => Promise<void>;
  getAISnapshot: () => Promise<string>;
  selectSnapshotRef: (ref: string) => Promise<any>;
}

/**
 * Connect to dev-browser and get the Facebook page
 */
export async function connectToFacebook(serverUrl: string): Promise<FacebookClient> {
  const client = await devBrowserConnect(serverUrl);
  const page = await client.page('facebook');

  return {
    page,
    disconnect: async () => {
      await client.disconnect();
    },
    getAISnapshot: async () => {
      return await client.getAISnapshot('facebook');
    },
    selectSnapshotRef: async (ref: string) => {
      return await client.selectSnapshotRef('facebook', ref);
    },
  };
}

/**
 * Wait for page to load completely
 */
export async function waitForLoad(page: Page): Promise<void> {
  await waitForPageLoad(page);
}

/**
 * Scroll page to load dynamic content
 */
export async function scrollToLoad(page: Page, scrolls: number = 3): Promise<void> {
  for (let i = 0; i < scrolls; i++) {
    await page.evaluate(() => {
      window.scrollBy(0, window.innerHeight);
    });
    await page.waitForTimeout(1000);
  }
}

/**
 * Take a screenshot for debugging
 */
export async function takeScreenshot(page: Page, filename: string): Promise<void> {
  await page.screenshot({ path: filename, fullPage: true });
  console.log(`Screenshot saved: ${filename}`);
}
