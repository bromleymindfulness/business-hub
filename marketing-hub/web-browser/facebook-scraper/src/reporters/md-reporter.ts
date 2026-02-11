/**
 * Markdown report generator for scraped Facebook data
 */
import type { ScrapedData, PostData, EventData } from '../scrapers/types.js';
import { calculateAnalytics } from './json-reporter.js';
import * as fs from 'fs';
import * as path from 'path';

/**
 * Generate Markdown report and save to file
 */
export async function generateMarkdownReport(
  data: ScrapedData,
  outputDir: string
): Promise<string> {
  // Ensure output directory exists
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }

  // Generate filename with timestamp
  const timestamp = new Date().toISOString().replace(/[:.]/g, '-').slice(0, -5);
  const filename = `facebook-report-${timestamp}.md`;
  const filepath = path.join(outputDir, filename);

  // Generate markdown content
  const markdown = generateMarkdown(data);

  // Write file
  fs.writeFileSync(filepath, markdown, 'utf-8');

  console.log(`Markdown report saved: ${filepath}`);
  return filepath;
}

/**
 * Generate markdown content from scraped data
 */
function generateMarkdown(data: ScrapedData): string {
  const analytics = calculateAnalytics(data);
  const date = new Date(data.timestamp).toLocaleString();

  let md = '';

  // Header
  md += `# Facebook Business Page Report\n\n`;
  md += `**Generated:** ${date}\n`;
  md += `**Page:** [${data.profile.name}](${data.pageUrl})\n\n`;
  md += `---\n\n`;

  // Profile Overview
  md += `## Profile Overview\n\n`;
  md += `**Name:** ${data.profile.name}\n`;
  if (data.profile.category) md += `**Category:** ${data.profile.category}\n`;
  if (data.profile.followers) md += `**Followers:** ${data.profile.followers.toLocaleString()}\n`;
  if (data.profile.rating) md += `**Rating:** ${data.profile.rating}/5`;
  if (data.profile.reviewCount) md += ` (${data.profile.reviewCount} reviews)`;
  md += `\n`;
  if (data.profile.location) md += `**Location:** ${data.profile.location}\n`;
  if (data.profile.about) {
    md += `\n**About:**\n${data.profile.about}\n`;
  }
  md += `\n`;

  // Events
  if (data.events.length > 0) {
    md += `## Upcoming Events (${data.events.length})\n\n`;
    for (const event of data.events) {
      md += formatEvent(event);
    }
    md += `\n`;
  } else {
    md += `## Upcoming Events\n\nNo upcoming events found.\n\n`;
  }

  // Featured Posts
  if (data.featuredPosts.length > 0) {
    md += `## Featured/Pinned Posts (${data.featuredPosts.length})\n\n`;
    for (const post of data.featuredPosts) {
      md += formatPost(post);
    }
    md += `\n`;
  }

  // Recent Posts Performance
  md += `## Recent Posts Performance\n\n`;
  md += `**Total Posts Analyzed:** ${analytics.totalPosts}\n`;
  md += `**Average Engagement:** ${analytics.avgEngagement} interactions/post\n`;
  md += `**Total Engagement:** ${analytics.totalEngagement} interactions\n\n`;

  if (analytics.topPerformingPost) {
    md += `### Top Performing Post\n\n`;
    md += `**Content:** "${analytics.topPerformingPost.content}"\n\n`;
    if (analytics.topPerformingPost.engagement) {
      const eng = analytics.topPerformingPost.engagement;
      md += `**Engagement:**\n`;
      md += `- Likes: ${eng.likes}\n`;
      md += `- Comments: ${eng.comments}\n`;
      md += `- Shares: ${eng.shares}\n`;
      md += `- Total: ${eng.likes + eng.comments + eng.shares}\n`;
    }
    if (analytics.topPerformingPost.url) {
      md += `\n[View Post](${analytics.topPerformingPost.url})\n`;
    }
    md += `\n`;
  }

  // Recent Posts Sample
  if (data.recentPosts.length > 0) {
    md += `### Recent Posts Sample (Latest ${Math.min(5, data.recentPosts.length)})\n\n`;
    const samplePosts = data.recentPosts.slice(0, 5);
    for (const post of samplePosts) {
      md += formatPost(post, true);
    }
  }

  // Recommendations Section
  md += `\n---\n\n`;
  md += `## Recommendations for Social Media Marketing\n\n`;
  md += generateRecommendations(data, analytics);

  return md;
}

/**
 * Format an event for markdown
 */
function formatEvent(event: EventData): string {
  let md = `### ${event.title}\n\n`;
  if (event.datetime) md += `**Date:** ${event.datetime}\n`;
  if (event.location) md += `**Location:** ${event.location}\n`;
  if (event.interested || event.going) {
    md += `**Attendance:** `;
    const parts = [];
    if (event.interested) parts.push(`${event.interested} interested`);
    if (event.going) parts.push(`${event.going} going`);
    md += parts.join(', ') + `\n`;
  }
  if (event.description) {
    md += `\n${event.description}\n`;
  }
  if (event.url) {
    md += `\n[View Event](${event.url})\n`;
  }
  md += `\n`;
  return md;
}

/**
 * Format a post for markdown
 */
function formatPost(post: PostData, brief: boolean = false): string {
  let md = '';

  // Content preview
  const preview = brief && post.content.length > 150
    ? post.content.slice(0, 150) + '...'
    : post.content;
  md += `**Post:** "${preview}"\n\n`;

  // Metadata
  if (post.timestamp) md += `- **Posted:** ${post.timestamp}\n`;
  md += `- **Type:** ${post.type}\n`;

  // Engagement
  if (post.engagement) {
    const total = post.engagement.likes + post.engagement.comments + post.engagement.shares;
    md += `- **Engagement:** ${total} total (${post.engagement.likes} likes, ${post.engagement.comments} comments, ${post.engagement.shares} shares)\n`;
  }

  if (post.url) md += `- [View Post](${post.url})\n`;
  md += `\n`;

  return md;
}

/**
 * Generate recommendations based on the data
 */
function generateRecommendations(data: ScrapedData, analytics: any): string {
  let md = '';

  // Posting frequency
  const postCount = data.recentPosts.length;
  if (postCount < 10) {
    md += `### Increase Posting Frequency\n`;
    md += `- Only ${postCount} recent posts found. Consider posting more regularly (aim for 3-5 posts/week).\n\n`;
  }

  // Engagement analysis
  if (analytics.avgEngagement < 20) {
    md += `### Improve Engagement\n`;
    md += `- Average engagement (${analytics.avgEngagement}) is relatively low.\n`;
    md += `- Consider: asking questions, using more visuals, posting at optimal times, using hashtags.\n\n`;
  }

  // Event promotion
  if (data.events.length > 0) {
    md += `### Event Promotion\n`;
    md += `- You have ${data.events.length} upcoming event(s). Make sure to:\n`;
    md += `  - Create countdown posts\n`;
    md += `  - Share behind-the-scenes content\n`;
    md += `  - Engage with people who marked interested/going\n\n`;
  }

  // Content variety
  const postTypes = data.recentPosts.reduce((acc, post) => {
    acc[post.type] = (acc[post.type] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  md += `### Content Variety\n`;
  md += `- Current post type distribution:\n`;
  for (const [type, count] of Object.entries(postTypes)) {
    md += `  - ${type}: ${count}\n`;
  }
  md += `- Consider mixing different content types for better engagement.\n\n`;

  // Profile completeness
  const missingFields = [];
  if (!data.profile.about) missingFields.push('about section');
  if (!data.profile.location) missingFields.push('location');
  if (!data.profile.hours) missingFields.push('business hours');

  if (missingFields.length > 0) {
    md += `### Complete Your Profile\n`;
    md += `- Missing: ${missingFields.join(', ')}\n`;
    md += `- A complete profile builds trust and helps people find you.\n\n`;
  }

  // General tips
  md += `### General Tips\n`;
  md += `- Respond promptly to comments to boost engagement\n`;
  md += `- Use Facebook Insights for detailed analytics\n`;
  md += `- Consider running targeted ads for events or promotions\n`;
  md += `- Share user-generated content when appropriate\n`;
  md += `- Post when your audience is most active\n\n`;

  return md;
}
