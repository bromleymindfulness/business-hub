# Facebook Scraper Quick Start Guide

## Installation Complete!

The Facebook business page scraper has been set up. Here's how to get started:

## Step 1: Install Dependencies

Since bun is now installed, open your terminal and run:

```bash
cd facebook-scraper
source ~/.zshrc    # Load bun into PATH
./setup.sh         # Install dependencies
```

Or manually:
```bash
cd facebook-scraper
bun install
```

## Step 2: Configure Your Facebook Page

```bash
cp .env.example .env
```

Then edit the `.env` file and set:
```
FACEBOOK_PAGE_URL=https://www.facebook.com/your-business-page
```

## Step 3: Start dev-browser Server

In a **new terminal window**:
```bash
cd ../dev-browser/skills/dev-browser
./server.sh
```

Wait for the "Ready" message before proceeding.

## Step 4: Check Facebook Login

Back in your main terminal:
```bash
bun run auth-check
```

If you're not logged in:
1. The browser window will open showing Facebook
2. Manually log into Facebook in that window
3. Your session will persist for all future runs

## Step 5: Run the Scraper

```bash
bun run scrape
```

This will:
- Connect to dev-browser
- Navigate to your Facebook business page
- Scrape profile, events, and posts
- Generate reports in `reports/`

## Step 6: Use Reports with Claude Desktop

1. Find the Markdown report: `reports/facebook-report-YYYY-MM-DD-HH-MM.md`
2. Open Claude Desktop
3. Attach the report file
4. Ask Claude for marketing advice:
   - "What can I improve based on this report?"
   - "Analyze my posting strategy"
   - "Help me plan next week's content"

## Available Commands

```bash
bun run scrape       # Full scrape + generate reports
bun run auth-check   # Verify Facebook login status
bun run test         # Test individual scrapers
```

## Project Structure

```
web-browser/
├── dev-browser/              # Browser automation engine
└── facebook-scraper/         # Your scraper project
    ├── src/
    │   ├── scrapers/         # Profile, events, posts scrapers
    │   └── reporters/        # JSON & Markdown generators
    ├── scripts/              # CLI tools
    └── reports/              # Generated reports (output)
```

## Troubleshooting

### "bun: command not found"
Run: `source ~/.zshrc` or `exec /bin/zsh`

### "dev-browser connection failed"
Make sure dev-browser server is running in another terminal

### "Not logged into Facebook"
Run `bun run auth-check` and log in manually when the browser opens

### Empty data in reports
- Verify your Facebook page URL is correct
- Run `bun run test` to see detailed scraper output
- Facebook's layout changes often; scrapers use flexible selectors

## What Gets Scraped

✅ **Profile Data**
- Business name, category, followers
- Rating and review count
- About section, location, hours

✅ **Events**
- Upcoming events with dates
- Attendance (interested/going)
- Event descriptions and links

✅ **Posts**
- Featured/pinned posts
- Recent posts (configurable count)
- Engagement metrics (likes, comments, shares)
- Post content and media

## Next Steps

Once you have a report:
1. Review the auto-generated marketing recommendations
2. Use Claude Desktop to get personalized advice
3. Schedule the scraper to run weekly for trend analysis
4. Compare reports over time to track improvement

---

**Need help?** See the full README.md in the facebook-scraper directory.
