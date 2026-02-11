/**
 * Configuration for Facebook scraper
 */
export interface Config {
  /** Facebook business page URL to scrape */
  facebookPageUrl: string;
  /** dev-browser server URL */
  devBrowserUrl: string;
  /** Maximum number of recent posts to scrape */
  maxRecentPosts: number;
  /** Whether to include engagement metrics (likes, comments, shares) */
  includeEngagement: boolean;
  /** Directory to save generated reports */
  reportOutputDir: string;
}

/**
 * Load configuration from environment variables with defaults
 */
export function loadConfig(): Config {
  return {
    facebookPageUrl: process.env.FACEBOOK_PAGE_URL || '',
    devBrowserUrl: process.env.DEV_BROWSER_URL || 'http://localhost:9222',
    maxRecentPosts: parseInt(process.env.MAX_RECENT_POSTS || '20', 10),
    includeEngagement: process.env.INCLUDE_ENGAGEMENT !== 'false',
    reportOutputDir: process.env.REPORT_OUTPUT_DIR || './reports',
  };
}

/**
 * Validate configuration
 */
export function validateConfig(config: Config): void {
  if (!config.facebookPageUrl) {
    throw new Error('FACEBOOK_PAGE_URL is required in environment variables or .env file');
  }

  if (!config.facebookPageUrl.includes('facebook.com')) {
    throw new Error('FACEBOOK_PAGE_URL must be a valid Facebook URL');
  }

  if (config.maxRecentPosts < 1 || config.maxRecentPosts > 100) {
    throw new Error('MAX_RECENT_POSTS must be between 1 and 100');
  }
}
