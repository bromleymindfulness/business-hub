# Marketing Hub - Web Browser Projects

## Current State

### Facebook Scraper Project

**Status:** Connection working, needs scraper implementation

**What Works:**
- ✅ dev-browser server runs successfully
- ✅ Connection works when scripts run FROM dev-browser directory
- ✅ Can navigate to Facebook
- ✅ Basic login check implemented

**Known Issue:**
- ❌ facebook-scraper directory has Playwright version compatibility issues
- Connection times out when running from facebook-scraper directory
- **Workaround:** Run all scripts from `dev-browser/skills/dev-browser/tmp/` directory

**Architecture:**
```
web-browser/
├── dev-browser/                    # Cloned repo - USE THIS for scripts
│   └── skills/dev-browser/
│       └── tmp/
│           └── facebook-scrape.ts  # Working script location
└── facebook-scraper/               # Has code but connection doesn't work
    └── src/
        ├── scrapers/               # Scraper code (reference)
        └── reporters/              # Reporter code (reference)
```

## Next Steps

1. **Log into Facebook** (one-time)
   - Start dev-browser server
   - Run the facebook-scrape.ts script
   - Manually log into Facebook in the browser window
   - Session persists forever

2. **Implement Scrapers**
   - Copy scraper logic from `facebook-scraper/src/scrapers/`
   - Adapt to run from dev-browser/tmp/ directory
   - Implement: profile, events, posts scrapers

3. **Implement Reporters**
   - Copy reporter logic from `facebook-scraper/src/reporters/`
   - Generate JSON and Markdown reports
   - Save to reports directory

4. **Create Full Workflow**
   - Combine scrapers + reporters
   - Run on schedule or on-demand
   - Use reports with Claude Desktop for marketing advice

## Running Scripts

**Always from dev-browser directory:**
```bash
cd /Users/robertmitchell/Dropbox/src/business-ecosystem/business-hub/marketing-hub/web-browser/dev-browser/skills/dev-browser
bun x tsx tmp/your-script.ts
```

## Technical Notes

- **Bun location:** `~/.bun/bin/bun` (v1.3.4)
- **Playwright version:** 1.49.0 (must match dev-browser)
- **Server ports:** 9222 (HTTP API), 9223 (WebSocket CDP)
- **Browser:** Chromium (Playwright's version)

## Reference Code

The `facebook-scraper/` directory contains complete implementation code:
- `src/scrapers/` - Profile, events, posts scraping logic
- `src/reporters/` - JSON and Markdown report generators
- `src/config.ts` - Configuration management

This code is correct but needs to be adapted to run from dev-browser/tmp/ directory.
