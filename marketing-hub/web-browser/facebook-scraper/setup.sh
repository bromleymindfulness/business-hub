#!/bin/bash
# Setup script for facebook-scraper

set -e

echo "========================================="
echo "  Facebook Scraper Setup"
echo "========================================="
echo ""

# Check if bun is available
if ! command -v bun &> /dev/null; then
    echo "Error: bun is not in PATH"
    echo "Please run: source ~/.zshrc"
    echo "Or use full path: ~/.bun/bin/bun"
    exit 1
fi

echo "Bun version: $(bun --version)"
echo ""

# Install dependencies
echo "Installing dependencies..."
bun install

echo ""
echo "========================================="
echo "  Setup Complete!"
echo "========================================="
echo ""
echo "Next steps:"
echo "  1. cp .env.example .env"
echo "  2. Edit .env and set your FACEBOOK_PAGE_URL"
echo "  3. Start dev-browser: cd ../dev-browser/skills/dev-browser && ./server.sh"
echo "  4. Check login: bun run auth-check"
echo "  5. Run scraper: bun run scrape"
echo ""
