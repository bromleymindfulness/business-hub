#!/usr/bin/env bun
/**
 * CLI script to run the Facebook scraper
 */
import { scrapeFacebookPage } from '../src/index.js';

async function main() {
  try {
    console.log('========================================');
    console.log('  Facebook Business Page Scraper');
    console.log('========================================\n');

    await scrapeFacebookPage();

    console.log('\n========================================');
    console.log('  Scraping completed successfully!');
    console.log('========================================\n');
    process.exit(0);
  } catch (error) {
    console.error('\n========================================');
    console.error('  ERROR');
    console.error('========================================\n');

    if (error instanceof Error) {
      console.error(error.message);
      if (error.stack) {
        console.error('\nStack trace:');
        console.error(error.stack);
      }
    } else {
      console.error(error);
    }

    console.error('\n========================================\n');
    process.exit(1);
  }
}

main();
