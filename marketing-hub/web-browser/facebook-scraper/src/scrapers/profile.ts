/**
 * Scraper for Facebook business page profile information
 */
import type { Page } from 'playwright';
import type { ProfileData } from './types.js';

/**
 * Extract profile data from Facebook business page
 */
export async function scrapeProfile(page: Page): Promise<ProfileData> {
  console.log('Scraping profile data...');

  const profile = await page.evaluate(() => {
    const data: Partial<ProfileData> = {
      name: '',
      category: null,
      followers: null,
      rating: null,
      reviewCount: null,
      about: null,
      hours: null,
      location: null,
      profileImageUrl: null,
      coverPhotoUrl: null,
    };

    // Extract page name - try multiple selectors
    const nameSelectors = [
      'h1',
      '[role="main"] h1',
      '[data-pagelet="ProfileActions"] h1',
    ];
    for (const selector of nameSelectors) {
      const el = document.querySelector(selector);
      if (el?.textContent?.trim()) {
        data.name = el.textContent.trim();
        break;
      }
    }

    // Extract category
    const categoryEl = document.querySelector('[class*="category"]');
    if (categoryEl?.textContent) {
      data.category = categoryEl.textContent.trim();
    }

    // Extract followers - look for text like "1.2K followers"
    const followersRegex = /([\d,.]+[KMB]?)\s+(followers|likes)/i;
    const bodyText = document.body.innerText;
    const followersMatch = bodyText.match(followersRegex);
    if (followersMatch) {
      const value = followersMatch[1];
      data.followers = parseCount(value);
    }

    // Extract rating - look for star rating
    const ratingRegex = /([\d.]+)\s+(?:out of 5|stars?)/i;
    const ratingMatch = bodyText.match(ratingRegex);
    if (ratingMatch) {
      data.rating = parseFloat(ratingMatch[1]);
    }

    // Extract review count
    const reviewRegex = /([\d,]+)\s+(?:reviews?|ratings?)/i;
    const reviewMatch = bodyText.match(reviewRegex);
    if (reviewMatch) {
      data.reviewCount = parseInt(reviewMatch[1].replace(/,/g, ''), 10);
    }

    // Extract about section
    const aboutSelectors = [
      '[data-pagelet="ProfileAbout"]',
      '[role="article"]',
      '.about',
    ];
    for (const selector of aboutSelectors) {
      const el = document.querySelector(selector);
      if (el?.textContent) {
        const text = el.textContent.trim();
        if (text.length > 20 && text.length < 1000) {
          data.about = text;
          break;
        }
      }
    }

    // Extract profile image
    const profileImgEl = document.querySelector<HTMLImageElement>('image, img[alt*="profile"], [data-imgperflogname="profileCoverPhoto"] img');
    if (profileImgEl?.src) {
      data.profileImageUrl = profileImgEl.src;
    }

    // Extract cover photo
    const coverImgEl = document.querySelector<HTMLImageElement>('[data-pagelet="ProfileCover"] img, [role="img"][aria-label*="cover"]');
    if (coverImgEl?.src) {
      data.coverPhotoUrl = coverImgEl.src;
    }

    // Helper function to parse count strings like "1.2K", "5M", etc.
    function parseCount(str: string): number {
      const num = parseFloat(str.replace(/,/g, ''));
      const multiplier = str.toUpperCase();
      if (multiplier.includes('K')) return Math.round(num * 1000);
      if (multiplier.includes('M')) return Math.round(num * 1000000);
      if (multiplier.includes('B')) return Math.round(num * 1000000000);
      return Math.round(num);
    }

    return data as ProfileData;
  });

  // Ensure we at least have a name
  if (!profile.name) {
    const title = await page.title();
    profile.name = title.split('|')[0].trim();
  }

  console.log(`Profile scraped: ${profile.name}`);
  return profile;
}
