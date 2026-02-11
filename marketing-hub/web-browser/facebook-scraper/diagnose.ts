#!/usr/bin/env bun
/**
 * Diagnostic script to test dev-browser connection
 */

console.log("Step 1: Testing HTTP endpoint...");
const httpResponse = await fetch("http://localhost:9222/");
const serverInfo = await httpResponse.json();
console.log("✅ HTTP endpoint works:", serverInfo);

console.log("\nStep 2: Testing WebSocket endpoint...");
console.log("WebSocket URL:", serverInfo.wsEndpoint);

console.log("\nStep 3: Attempting to connect via Playwright...");
import { chromium } from 'playwright';

try {
  const browser = await chromium.connectOverCDP(serverInfo.wsEndpoint, {
    timeout: 10000
  });
  console.log("✅ Connected to browser!");

  const contexts = browser.contexts();
  console.log("Browser contexts:", contexts.length);

  for (const context of contexts) {
    const pages = context.pages();
    console.log(`Context has ${pages.length} pages`);
    for (const page of pages) {
      console.log(`  - ${page.url()}`);
    }
  }

  await browser.close();
  console.log("✅ Disconnected successfully");
} catch (error) {
  console.error("❌ Failed to connect:");
  console.error(error);

  console.log("\nTroubleshooting steps:");
  console.log("1. Check if dev-browser server is showing any errors");
  console.log("2. Try restarting the dev-browser server");
  console.log("3. Check if port 9223 is accessible: lsof -i :9223");
  console.log("4. Try closing the Chrome window and restarting");
}
