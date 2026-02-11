# Facebook Scraper - Quick Start

## Where We Left Off

✅ Successfully connected to Facebook from dev-browser
✅ Basic script working
⏸️ Need to log into Facebook manually (one-time)
⏸️ Need to implement full scrapers

## Next Session: Getting Started

### Step 1: Start dev-browser Server

Open a terminal and run:
```bash
cd /Users/robertmitchell/Dropbox/src/business-ecosystem/business-hub/marketing-hub/web-browser/dev-browser/skills/dev-browser
./server.sh
```

Wait for "Ready" message. **Keep this terminal open!**

### Step 2: Log Into Facebook (One-Time)

In a **new terminal**:
```bash
cd /Users/robertmitchell/Dropbox/src/business-ecosystem/business-hub/marketing-hub/web-browser/dev-browser/skills/dev-browser

# Replace YourPageName with your actual Facebook business page
FACEBOOK_PAGE_URL="https://www.facebook.com/YourPageName" bun x tsx tmp/facebook-scrape.ts
```

A Chrome window will open showing Facebook. **Log in manually** if needed. Your session will persist forever.

### Step 3: Tell Claude What to Do Next

Once logged in, ask Claude to:
1. Implement the profile scraper (copy from `facebook-scraper/src/scrapers/profile.ts`)
2. Implement the events scraper (copy from `facebook-scraper/src/scrapers/events.ts`)
3. Implement the posts scraper (copy from `facebook-scraper/src/scrapers/posts.ts`)
4. Implement report generation (JSON + Markdown)
5. Create a single script that runs everything and generates reports

## Important Notes

### Always Run Scripts From dev-browser Directory

**This works:**
```bash
cd dev-browser/skills/dev-browser
bun x tsx tmp/your-script.ts
```

**This doesn't work (connection timeout):**
```bash
cd facebook-scraper
bun run anything
```

### Where Everything Is

```
web-browser/
├── dev-browser/skills/dev-browser/     ← RUN SCRIPTS HERE
│   └── tmp/
│       └── facebook-scrape.ts          ← Working script
│
└── facebook-scraper/                    ← REFERENCE CODE ONLY
    └── src/
        ├── scrapers/                    ← Copy from here
        ├── reporters/                   ← Copy from here
        └── config.ts                    ← Reference
```

## Your Facebook Page URL

Set your page URL when running scripts:
```bash
FACEBOOK_PAGE_URL="https://www.facebook.com/YOUR-PAGE-NAME" bun x tsx tmp/facebook-scrape.ts
```

Or ask Claude to add it as a default in the script.

## What the Scraper Will Do

1. **Connect** to dev-browser (persistent browser)
2. **Navigate** to your Facebook business page
3. **Scrape:**
   - Profile (name, followers, rating, about)
   - Events (upcoming events, dates, attendance)
   - Posts (recent + featured with engagement metrics)
4. **Generate Reports:**
   - JSON (structured data)
   - Markdown (for Claude Desktop analysis)
5. **Save** reports for marketing advice

## Getting Marketing Advice

Once reports are generated:
1. Open Claude Desktop
2. Attach the Markdown report
3. Ask: "Help me improve my social media marketing based on this report"

---

**Ready to continue?** Just start the dev-browser server and ask Claude to implement the scrapers!
