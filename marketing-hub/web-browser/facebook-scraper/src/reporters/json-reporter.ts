/**
 * JSON report generator for scraped Facebook data
 */
import type { ScrapedData } from '../scrapers/types.js';
import * as fs from 'fs';
import * as path from 'path';

/**
 * Generate JSON report and save to file
 */
export async function generateJsonReport(
  data: ScrapedData,
  outputDir: string
): Promise<string> {
  // Ensure output directory exists
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }

  // Generate filename with timestamp
  const timestamp = new Date().toISOString().replace(/[:.]/g, '-').slice(0, -5);
  const filename = `facebook-report-${timestamp}.json`;
  const filepath = path.join(outputDir, filename);

  // Write JSON file with pretty formatting
  const json = JSON.stringify(data, null, 2);
  fs.writeFileSync(filepath, json, 'utf-8');

  console.log(`JSON report saved: ${filepath}`);
  return filepath;
}

/**
 * Calculate analytics from scraped data
 */
export function calculateAnalytics(data: ScrapedData) {
  const allPosts = [...data.featuredPosts, ...data.recentPosts];

  if (allPosts.length === 0) {
    return {
      totalPosts: 0,
      avgEngagement: 0,
      totalEngagement: 0,
      topPerformingPost: null,
    };
  }

  // Calculate total engagement
  let totalEngagement = 0;
  let topPost = allPosts[0];
  let maxEngagement = 0;

  for (const post of allPosts) {
    if (post.engagement) {
      const postEngagement =
        post.engagement.likes +
        post.engagement.comments +
        post.engagement.shares;

      totalEngagement += postEngagement;

      if (postEngagement > maxEngagement) {
        maxEngagement = postEngagement;
        topPost = post;
      }
    }
  }

  const avgEngagement = totalEngagement / allPosts.length;

  return {
    totalPosts: allPosts.length,
    avgEngagement: Math.round(avgEngagement * 10) / 10,
    totalEngagement,
    topPerformingPost: topPost
      ? {
          content: topPost.content.slice(0, 100) + '...',
          engagement: topPost.engagement,
          url: topPost.url,
        }
      : null,
  };
}
