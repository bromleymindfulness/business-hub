/**
 * Scraper for Facebook business page events
 */
import type { Page } from 'playwright';
import type { EventData } from './types.js';

/**
 * Extract upcoming events from Facebook business page
 */
export async function scrapeEvents(page: Page): Promise<EventData[]> {
  console.log('Scraping events...');

  try {
    // Try to navigate to events tab
    const eventsLinkSelectors = [
      'a[href*="/events"]',
      'text="Events"',
      '[role="tab"]:has-text("Events")',
    ];

    let navigated = false;
    for (const selector of eventsLinkSelectors) {
      try {
        const link = await page.locator(selector).first();
        if (await link.isVisible({ timeout: 2000 })) {
          await link.click();
          await page.waitForTimeout(2000);
          navigated = true;
          break;
        }
      } catch {
        // Try next selector
        continue;
      }
    }

    if (!navigated) {
      console.log('No events tab found, checking main page for events...');
    }

    // Extract events from page
    const events = await page.evaluate(() => {
      const eventElements: EventData[] = [];

      // Look for event cards/containers
      const eventSelectors = [
        '[role="article"]',
        '[data-pagelet*="Event"]',
        '[class*="event"]',
      ];

      const processedTexts = new Set<string>();

      for (const selector of eventSelectors) {
        const elements = document.querySelectorAll(selector);

        for (const el of elements) {
          const text = el.textContent || '';

          // Skip if we've already processed similar text
          const textKey = text.slice(0, 50);
          if (processedTexts.has(textKey)) continue;

          // Look for date patterns
          const datePatterns = [
            /(?:Mon|Tue|Wed|Thu|Fri|Sat|Sun)[a-z]*,?\s+(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\s+\d{1,2}(?:,?\s+\d{4})?/i,
            /\d{1,2}\/\d{1,2}\/\d{2,4}/,
            /(?:January|February|March|April|May|June|July|August|September|October|November|December)\s+\d{1,2}/i,
          ];

          let hasDate = false;
          let datetime: string | null = null;

          for (const pattern of datePatterns) {
            const match = text.match(pattern);
            if (match) {
              hasDate = true;
              datetime = match[0];
              break;
            }
          }

          if (!hasDate) continue;

          // Extract title (usually first heading or bold text)
          const titleEl = el.querySelector('h2, h3, h4, strong, [role="heading"]');
          const title = titleEl?.textContent?.trim() || '';

          if (!title || title.length < 3) continue;

          // Look for location
          const locationRegex = /(?:at|@)\s+([^•\n]{5,50})/;
          const locationMatch = text.match(locationRegex);
          const location = locationMatch ? locationMatch[1].trim() : null;

          // Look for interested/going counts
          const interestedRegex = /(\d+)\s+(?:interested|people interested)/i;
          const goingRegex = /(\d+)\s+(?:going|people going)/i;

          const interestedMatch = text.match(interestedRegex);
          const goingMatch = text.match(goingRegex);

          const interested = interestedMatch ? parseInt(interestedMatch[1], 10) : null;
          const going = goingMatch ? parseInt(goingMatch[1], 10) : null;

          // Extract event URL
          const linkEl = el.querySelector<HTMLAnchorElement>('a[href*="/events/"]');
          const url = linkEl?.href || null;

          // Extract image
          const imgEl = el.querySelector<HTMLImageElement>('img');
          const imageUrl = imgEl?.src || null;

          // Extract description (limited)
          const description = text.length > 100 ? text.slice(0, 200) + '...' : text;

          eventElements.push({
            title,
            datetime,
            location,
            description,
            interested,
            going,
            url,
            imageUrl,
          });

          processedTexts.add(textKey);
        }
      }

      return eventElements;
    });

    // Deduplicate events by title
    const uniqueEvents = Array.from(
      new Map(events.map(e => [e.title, e])).values()
    );

    console.log(`Found ${uniqueEvents.length} events`);
    return uniqueEvents;

  } catch (error) {
    console.error('Error scraping events:', error);
    return [];
  }
}
