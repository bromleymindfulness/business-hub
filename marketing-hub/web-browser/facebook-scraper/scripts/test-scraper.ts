#!/usr/bin/env bun
/**
 * Test individual scrapers
 */
import { loadConfig, validateConfig } from '../src/config.js';
import { connectToFacebook, waitForLoad, takeScreenshot } from '../src/client.js';
import { scrapeProfile } from '../src/scrapers/profile.js';
import { scrapeEvents } from '../src/scrapers/events.js';
import { scrapePosts } from '../src/scrapers/posts.js';

async function main() {
  console.log('========================================');
  console.log('  Facebook Scraper Test');
  console.log('========================================\n');

  const config = loadConfig();
  validateConfig(config);

  const client = await connectToFacebook(config.devBrowserUrl);

  try {
    console.log(`Navigating to ${config.facebookPageUrl}...`);
    await client.page.goto(config.facebookPageUrl, {
      waitUntil: 'domcontentloaded',
    });
    await waitForLoad(client.page);

    // Take screenshot
    await takeScreenshot(client.page, 'reports/test-page-load.png');

    // Test profile scraper
    console.log('\n--- Testing Profile Scraper ---');
    const profile = await scrapeProfile(client.page);
    console.log(JSON.stringify(profile, null, 2));

    // Test events scraper
    console.log('\n--- Testing Events Scraper ---');
    const events = await scrapeEvents(client.page);
    console.log(`Found ${events.length} events`);
    if (events.length > 0) {
      console.log('First event:', JSON.stringify(events[0], null, 2));
    }

    // Navigate back for posts
    console.log('\n--- Navigating back for posts ---');
    await client.page.goto(config.facebookPageUrl, {
      waitUntil: 'domcontentloaded',
    });
    await waitForLoad(client.page);

    // Test posts scraper
    console.log('\n--- Testing Posts Scraper ---');
    const { featured, recent } = await scrapePosts(client.page, 5, true);
    console.log(`Found ${featured.length} featured posts and ${recent.length} recent posts`);
    if (recent.length > 0) {
      console.log('First recent post:', JSON.stringify(recent[0], null, 2));
    }

    // Get AI snapshot for inspection
    console.log('\n--- Getting AI Snapshot ---');
    const snapshot = await client.getAISnapshot();
    console.log('Snapshot preview (first 500 chars):');
    console.log(snapshot.slice(0, 500));
    console.log('...\n');

    console.log('========================================');
    console.log('  Test completed successfully!');
    console.log('========================================\n');

  } catch (error) {
    console.error('Test failed:');
    console.error(error);
    process.exit(1);
  } finally {
    await client.disconnect();
  }
}

main();
