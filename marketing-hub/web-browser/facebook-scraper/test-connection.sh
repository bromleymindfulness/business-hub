#!/bin/bash
# Test connection to dev-browser and navigate to Facebook

cd /Users/robertmitchell/.claude/plugins/marketplaces/dev-browser-marketplace/skills/dev-browser

echo "Testing dev-browser connection..."

bun x tsx <<'EOF'
import { connect, waitForPageLoad } from "@/client.js";

console.log("Connecting to dev-browser...");
const client = await connect("http://localhost:9222");

console.log("Getting 'facebook' page...");
const page = await client.page("facebook");

console.log("Navigating to Facebook...");
await page.goto("https://www.facebook.com");
await waitForPageLoad(page);

console.log("\n===========================================");
console.log("Current URL:", page.url());
console.log("Page title:", await page.title());
console.log("===========================================\n");

// Check if logged in
const isLoggedIn = await page.evaluate(() => {
  const indicators = [
    '[aria-label="Your profile"]',
    '[data-pagelet="LeftRail"]',
    '[aria-label="Account"]',
  ];

  for (const selector of indicators) {
    if (document.querySelector(selector)) return true;
  }

  const loginForm = document.querySelector('input[name="email"]');
  return !loginForm;
});

if (isLoggedIn) {
  console.log("✅ You are LOGGED IN to Facebook!");
} else {
  console.log("❌ You are NOT logged in to Facebook.");
  console.log("\n👉 Look at the browser window and log in manually.");
  console.log("   The session will persist for future runs.");
}

console.log("\nPage will stay open. Press Ctrl+C when done.");
await client.disconnect();
EOF
