# Facebook Business Page Scraper

Automated scraper for Facebook business pages using dev-browser. Extracts profile information, events, and posts to generate comprehensive marketing reports for analysis by Claude Desktop.

## Features

- **Profile Data**: Business name, category, followers, rating, about section
- **Events**: Upcoming events with dates, locations, and attendance stats
- **Posts**: Featured and recent posts with engagement metrics (likes, comments, shares)
- **Automated Reports**: Generates both JSON (for programmatic use) and Markdown (for Claude Desktop analysis)
- **Persistent Sessions**: Uses dev-browser to maintain Facebook login across runs
- **Smart Scraping**: Handles dynamic content, scrolling, and Facebook's various layouts

## Prerequisites

1. **Bun** runtime (v1.0 or later)
   ```bash
   curl -fsSL https://bun.sh/install | bash
   ```

2. **dev-browser** server running
   - Located in `../dev-browser/skills/dev-browser/`
   - Must be started before running the scraper

## Installation

1. Install dependencies:
   ```bash
   cd facebook-scraper
   bun install
   ```

2. Configure your Facebook page:
   ```bash
   cp .env.example .env
   # Edit .env and set your Facebook page URL
   ```

   Required environment variable:
   ```
   FACEBOOK_PAGE_URL=https://www.facebook.com/your-business-page
   ```

   Optional settings:
   ```
   DEV_BROWSER_URL=http://localhost:9222    # dev-browser server URL
   MAX_RECENT_POSTS=20                      # How many posts to scrape
   INCLUDE_ENGAGEMENT=true                  # Include likes/comments/shares
   REPORT_OUTPUT_DIR=./reports              # Where to save reports
   ```

## Usage

### Step 1: Start dev-browser Server

In a separate terminal:
```bash
cd ../dev-browser/skills/dev-browser
./server.sh
```

Wait for the "Ready" message before proceeding.

### Step 2: Log into Facebook (One-Time)

The first time you run the scraper, you need to log into Facebook:

```bash
bun run auth-check
```

This will:
- Open Facebook in the dev-browser window
- Tell you if you're logged in or not
- If not logged in, manually log in through the browser window
- The session will persist for all future runs

### Step 3: Run the Scraper

```bash
bun run scrape
```

This will:
- Connect to dev-browser
- Navigate to your Facebook business page
- Scrape profile, events, and posts
- Generate JSON and Markdown reports in `reports/`

### Testing Individual Scrapers

To test the scraping functionality:
```bash
bun run test
```

This runs each scraper individually and shows sample output.

## Generated Reports

Reports are saved to `reports/` with timestamps:

### JSON Report (`facebook-report-YYYY-MM-DD-HH-MM.json`)

Structured data suitable for programmatic analysis:
```json
{
  "timestamp": "2025-12-11T23:45:00Z",
  "pageUrl": "https://facebook.com/your-business",
  "profile": {
    "name": "Your Business",
    "category": "Education",
    "followers": 1234,
    "rating": 4.8,
    // ...
  },
  "events": [...],
  "featuredPosts": [...],
  "recentPosts": [...]
}
```

### Markdown Report (`facebook-report-YYYY-MM-DD-HH-MM.md`)

Human-readable summary optimized for Claude Desktop:
- Profile overview
- Upcoming events
- Post performance analysis
- Top performing content
- Marketing recommendations

## Using Reports with Claude Desktop

1. Run the scraper to generate reports
2. Open Claude Desktop
3. Attach the Markdown report to your conversation
4. Ask Claude for marketing advice:
   - "What can I do to improve engagement?"
   - "Analyze my posting strategy"
   - "What content performs best?"
   - "Help me plan my next week of posts"

The report includes context about your business, current performance, and recommendations that Claude can build upon.

## Project Structure

```
facebook-scraper/
├── src/
│   ├── config.ts              # Configuration management
│   ├── client.ts              # dev-browser client wrapper
│   ├── index.ts               # Main orchestrator
│   ├── scrapers/
│   │   ├── types.ts           # Data type definitions
│   │   ├── profile.ts         # Profile scraper
│   │   ├── events.ts          # Events scraper
│   │   └── posts.ts           # Posts scraper
│   └── reporters/
│       ├── json-reporter.ts   # JSON report generator
│       └── md-reporter.ts     # Markdown report generator
├── scripts/
│   ├── scrape.ts              # Main CLI script
│   ├── auth-check.ts          # Check Facebook login
│   └── test-scraper.ts        # Test individual scrapers
├── reports/                   # Generated reports (gitignored)
├── package.json
├── tsconfig.json
└── README.md
```

## Troubleshooting

### "FACEBOOK_PAGE_URL is required"
- Make sure you've created a `.env` file
- Copy from `.env.example` and set your Facebook page URL

### "Failed to connect to dev-browser"
- Make sure dev-browser server is running
- Check that it's listening on the correct port (default: 9222)
- Look for "Ready" message in dev-browser terminal

### "Page not found" or scraping errors
- Run `bun run auth-check` to verify you're logged into Facebook
- Make sure the Facebook page URL is correct
- Try running `bun run test` to see detailed error messages

### Empty or missing data
- Facebook's layout changes frequently; scrapers use flexible selectors
- Some data may not be available on all pages
- Run with `bun run test` to see what's being detected
- Check the AI snapshot output for available elements

### Browser window not visible
- By default, dev-browser runs in headed mode (browser visible)
- If you want headless mode, start server with: `./server.sh --headless`
- Headed mode is recommended for initial setup and debugging

## Development

### Running TypeScript Checks

```bash
cd ../dev-browser/skills/dev-browser
bun x tsc --noEmit
```

### Customizing Scrapers

The scrapers use flexible selectors to handle Facebook's changing layouts. You can:

1. Add new selectors in `src/scrapers/*.ts`
2. Use `client.getAISnapshot()` to discover available elements
3. Test changes with `bun run test`

### Adding New Data Fields

1. Update types in `src/scrapers/types.ts`
2. Modify scraper logic in appropriate `src/scrapers/*.ts` file
3. Update report formatting in `src/reporters/*.ts`

## How It Works

1. **dev-browser** maintains a persistent Chromium instance
2. **Facebook session** is preserved (cookies, localStorage)
3. **Scrapers** use Playwright to extract data from the DOM
4. **Flexible selectors** handle Facebook's dynamic layouts
5. **Reports** are generated in both machine and human-readable formats
6. **Client disconnects** but page stays alive for next run

This approach is faster and more reliable than traditional scraping because:
- No need to log in every time
- Browser state is preserved
- Can iterate on scraping logic without restarting
- Full Playwright power for complex interactions

## License

Part of the Business Ecosystem project.

## Author

Robert Mitchell
