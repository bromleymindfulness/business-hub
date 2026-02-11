/**
 * Main orchestrator for Facebook scraping
 */
import { loadConfig, validateConfig } from './config.js';
import { connectToFacebook, waitForLoad } from './client.js';
import { scrapeProfile } from './scrapers/profile.js';
import { scrapeEvents } from './scrapers/events.js';
import { scrapePosts } from './scrapers/posts.js';
import type { ScrapedData } from './scrapers/types.js';
import { generateJsonReport } from './reporters/json-reporter.js';
import { generateMarkdownReport } from './reporters/md-reporter.js';

/**
 * Main scraping function
 */
export async function scrapeFacebookPage(): Promise<ScrapedData> {
  console.log('Starting Facebook page scraper...\n');

  // Load and validate configuration
  const config = loadConfig();
  validateConfig(config);

  console.log(`Target page: ${config.facebookPageUrl}`);
  console.log(`dev-browser: ${config.devBrowserUrl}\n`);

  // Connect to dev-browser
  console.log('Connecting to dev-browser...');
  const client = await connectToFacebook(config.devBrowserUrl);

  try {
    // Navigate to Facebook page
    console.log(`Navigating to ${config.facebookPageUrl}...`);
    await client.page.goto(config.facebookPageUrl, {
      waitUntil: 'domcontentloaded',
    });
    await waitForLoad(client.page);
    console.log('Page loaded\n');

    // Scrape profile data
    const profile = await scrapeProfile(client.page);

    // Scrape events
    const events = await scrapeEvents(client.page);

    // Navigate back to main page for posts
    console.log('\nNavigating back to main page for posts...');
    await client.page.goto(config.facebookPageUrl, {
      waitUntil: 'domcontentloaded',
    });
    await waitForLoad(client.page);

    // Scrape posts
    const { featured, recent } = await scrapePosts(
      client.page,
      config.maxRecentPosts,
      config.includeEngagement
    );

    // Compile scraped data
    const data: ScrapedData = {
      timestamp: new Date().toISOString(),
      pageUrl: config.facebookPageUrl,
      profile,
      events,
      featuredPosts: featured,
      recentPosts: recent,
    };

    console.log('\nScraping complete!');
    console.log(`Profile: ${profile.name}`);
    console.log(`Events: ${events.length}`);
    console.log(`Featured posts: ${featured.length}`);
    console.log(`Recent posts: ${recent.length}\n`);

    // Generate reports
    console.log('Generating reports...');
    const jsonPath = await generateJsonReport(data, config.reportOutputDir);
    const mdPath = await generateMarkdownReport(data, config.reportOutputDir);

    console.log('\nReports generated successfully:');
    console.log(`- JSON: ${jsonPath}`);
    console.log(`- Markdown: ${mdPath}`);

    return data;
  } finally {
    // Disconnect (page stays alive for next run)
    await client.disconnect();
    console.log('\nDisconnected from dev-browser (page persists)');
  }
}
