/**
 * Scraper for Facebook business page posts
 */
import type { Page } from 'playwright';
import type { PostData, PostEngagement } from './types.js';
import { scrollToLoad } from '../client.js';

/**
 * Extract posts from Facebook business page
 */
export async function scrapePosts(
  page: Page,
  maxPosts: number = 20,
  includeEngagement: boolean = true
): Promise<{ featured: PostData[]; recent: PostData[] }> {
  console.log(`Scraping up to ${maxPosts} posts...`);

  try {
    // Scroll to load more posts
    console.log('Scrolling to load posts...');
    await scrollToLoad(page, 3);

    // Extract posts from page
    const posts = await page.evaluate((options: { includeEngagement: boolean; maxPosts: number }) => {
      const postElements: PostData[] = [];

      // Look for post containers
      const postSelectors = [
        '[role="article"]',
        '[data-pagelet*="FeedUnit"]',
        '[data-testid="post"]',
        '.userContentWrapper',
      ];

      const allPosts: Element[] = [];
      for (const selector of postSelectors) {
        const elements = document.querySelectorAll(selector);
        elements.forEach(el => {
          // Check if it looks like a post (has some text content)
          if (el.textContent && el.textContent.length > 20) {
            allPosts.push(el);
          }
        });
        if (allPosts.length > 0) break;
      }

      console.log(`Found ${allPosts.length} potential post elements`);

      for (let i = 0; i < Math.min(allPosts.length, options.maxPosts); i++) {
        const el = allPosts[i];

        try {
          // Extract post content
          const contentEl = el.querySelector('[data-ad-preview="message"], [data-testid="post_message"], [class*="userContent"]');
          const content = contentEl?.textContent?.trim() || '';

          // Skip if no content
          if (!content || content.length < 3) continue;

          // Check if featured/pinned
          const isFeatured = el.textContent?.includes('Pinned') || el.textContent?.includes('Featured') || false;

          // Extract timestamp
          let timestamp: string | null = null;
          const timeEl = el.querySelector('abbr, time, [data-utime]');
          if (timeEl) {
            timestamp = timeEl.getAttribute('data-utime') ||
                       timeEl.getAttribute('datetime') ||
                       timeEl.textContent?.trim() ||
                       null;
          }

          // Determine post type
          let type: PostData['type'] = 'status';
          const hasVideo = el.querySelector('video') !== null;
          const hasImage = el.querySelector('img:not([alt*="profile"])') !== null;
          const hasLink = el.querySelector('a[href*="http"]:not([href*="facebook.com"])') !== null;

          if (hasVideo) type = 'video';
          else if (hasImage) type = 'photo';
          else if (hasLink) type = 'link';

          // Extract media URLs
          const mediaUrls: string[] = [];
          const imgElements = el.querySelectorAll<HTMLImageElement>('img:not([alt*="profile"])');
          imgElements.forEach(img => {
            if (img.src && !img.src.includes('emoji')) {
              mediaUrls.push(img.src);
            }
          });

          const videoElements = el.querySelectorAll<HTMLVideoElement>('video');
          videoElements.forEach(vid => {
            if (vid.src) {
              mediaUrls.push(vid.src);
            }
          });

          // Extract link URL
          let linkUrl: string | null = null;
          const linkEl = el.querySelector<HTMLAnchorElement>('a[href*="http"]:not([href*="facebook.com"])');
          if (linkEl) {
            linkUrl = linkEl.href;
          }

          // Extract post URL
          const postLinkEl = el.querySelector<HTMLAnchorElement>('a[href*="/posts/"], a[href*="/photos/"], a[href*="/videos/"]');
          const url = postLinkEl?.href || null;

          // Extract engagement if requested
          let engagement: PostEngagement | null = null;
          if (options.includeEngagement) {
            const text = el.textContent || '';

            // Parse likes (reactions)
            const likeRegex = /([\d,.]+[KMB]?)\s*(?:reactions?|likes?)/i;
            const likeMatch = text.match(likeRegex);
            const likes = likeMatch ? parseCount(likeMatch[1]) : 0;

            // Parse comments
            const commentRegex = /([\d,.]+[KMB]?)\s*comments?/i;
            const commentMatch = text.match(commentRegex);
            const comments = commentMatch ? parseCount(commentMatch[1]) : 0;

            // Parse shares
            const shareRegex = /([\d,.]+[KMB]?)\s*shares?/i;
            const shareMatch = text.match(shareRegex);
            const shares = shareMatch ? parseCount(shareMatch[1]) : 0;

            engagement = { likes, comments, shares };
          }

          postElements.push({
            content: content.slice(0, 1000), // Limit content length
            timestamp,
            type,
            isFeatured,
            engagement,
            url,
            mediaUrls: mediaUrls.slice(0, 5), // Limit to 5 media items
            linkUrl,
          });
        } catch (err) {
          console.error('Error processing post element:', err);
          continue;
        }
      }

      // Helper function to parse count strings
      function parseCount(str: string): number {
        const num = parseFloat(str.replace(/,/g, ''));
        const upper = str.toUpperCase();
        if (upper.includes('K')) return Math.round(num * 1000);
        if (upper.includes('M')) return Math.round(num * 1000000);
        if (upper.includes('B')) return Math.round(num * 1000000000);
        return Math.round(num);
      }

      return postElements;
    }, { includeEngagement, maxPosts });

    // Separate featured and recent posts
    const featured = posts.filter(p => p.isFeatured);
    const recent = posts.filter(p => !p.isFeatured);

    console.log(`Scraped ${featured.length} featured posts and ${recent.length} recent posts`);

    return { featured, recent };

  } catch (error) {
    console.error('Error scraping posts:', error);
    return { featured: [], recent: [] };
  }
}
