#!/usr/bin/env bun
/**
 * Check if user is logged into Facebook in dev-browser
 */
import { loadConfig } from '../src/config.js';
import { connectToFacebook, waitForLoad, takeScreenshot } from '../src/client.js';

async function main() {
  console.log('========================================');
  console.log('  Facebook Authentication Check');
  console.log('========================================\n');

  const config = loadConfig();

  console.log('Connecting to dev-browser...');
  const client = await connectToFacebook(config.devBrowserUrl);

  try {
    console.log('Navigating to Facebook...');
    await client.page.goto('https://www.facebook.com', {
      waitUntil: 'domcontentloaded',
    });
    await waitForLoad(client.page);

    // Check if logged in
    const isLoggedIn = await client.page.evaluate(() => {
      // Look for indicators that user is logged in
      const indicators = [
        '[aria-label="Your profile"]',
        '[data-pagelet="LeftRail"]',
        '[aria-label="Account"]',
        '[role="navigation"]',
      ];

      for (const selector of indicators) {
        if (document.querySelector(selector)) {
          return true;
        }
      }

      // Check for login form (indicates not logged in)
      const loginForm = document.querySelector('form[data-testid="royal_login_form"], #login_form, input[name="email"]');
      return !loginForm;
    });

    console.log('\n========================================');
    if (isLoggedIn) {
      console.log('  STATUS: LOGGED IN');
      console.log('========================================\n');
      console.log('You are logged into Facebook.');
      console.log('The scraper should work correctly.\n');

      // Get user info if possible
      const userName = await client.page.evaluate(() => {
        const profileLink = document.querySelector<HTMLElement>('[aria-label="Your profile"]');
        return profileLink?.textContent?.trim() || null;
      });

      if (userName) {
        console.log(`Logged in as: ${userName}\n`);
      }
    } else {
      console.log('  STATUS: NOT LOGGED IN');
      console.log('========================================\n');
      console.log('You are NOT logged into Facebook.');
      console.log('\nTo use the scraper, you need to:');
      console.log('1. The dev-browser window should be open');
      console.log('2. Manually log into Facebook in that browser');
      console.log('3. The session will persist for future runs\n');

      // Take screenshot
      await takeScreenshot(client.page, 'reports/facebook-login-page.png');
      console.log('Screenshot saved to help with login.\n');
    }
    console.log('========================================\n');

  } catch (error) {
    console.error('Error checking authentication:');
    console.error(error);
    process.exit(1);
  } finally {
    await client.disconnect();
  }
}

main();
