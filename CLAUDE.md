# Business Hub

## SESSION START PROTOCOL (REQUIRED ON EVERY NEW SESSION)

**On the first message of any new Claude Code session, you MUST:**

1. **Present Project Status** using this format:
   ```
   # Project Status Report

   **Project**: Business Hub (business-hub)
   **Last Session**: [Date from last git commit]

   ## Last Completed Work
   [Show last git commit message and date]

   ## Current Git Status
   [Run `git status --short` to show any uncommitted changes]

   ## Active Task
   [Read and display .claude/current-task.md if it exists, or state "No active task defined"]

   ## Ready to Proceed?
   Please review the above and either:
   - Confirm the current task scope is correct
   - Update the task definition
   - Define a new task
   ```

2. **Execute Status Commands**:
   - `git log -1 --pretty=format:"%h - %s (%cr)"` - Last commit
   - `git status --short` - Current changes
   - Read `.claude/current-task.md` - Active task definition

3. **Wait for User Confirmation** before proceeding with any work

**Purpose**: This memento pattern ensures context continuity across intermittent work sessions and prevents scope creep.

---

## Project Overview

AI-assisted business management system organizing financial, marketing, and operational data for two businesses:
- **Bromley Mindfulness (BM)**: In-person mindfulness courses, classes, and retreats in Bromley
- **The Meditation Course (MC)**: Online meditation training platform

## Structure

This is a document organization hub containing multiple sub-projects:

### Finance Hub
Financial year structure (e.g., 2025-26):
- **Income Tracking**: `bm-income-2025/`, `mc-income-2025/`, `other-income-2025/` (monthly folders)
- **Expense Tracking**: `bm-expenses/`, `mc-expenses/`, `other-expenses/` (shared costs)
- **Banking**: `banking-25-26/` (statements and data)
- **Reports**: `financial-reports-25-26/` (P&L, summaries, analysis)
- **Subscriptions**: `software-subscriptions/`, `subscriptions-tracker/`

### Marketing Hub
Business-specific marketing:
- `bm-marketing-hub/` - Bromley Mindfulness marketing materials
- `mc-marketing-hub/` - The Meditation Course marketing materials

### Other Directories
- `business-ecosystem-security/` - Security documentation
- `context-chatbot-upload-data/` - Data for context chatbot
- `private-podcasts-export/` - Podcast exports
- `uploads/` - General file uploads

## Tech Stack

Primarily document organization (no code/build process)

Subdirectories may contain:
- Python scripts for data processing
- Web browser automation tools (Playwright/Bun in `marketing-hub/web-browser/`)

## Purpose

Enable:
1. Clear separation of business finances for management accounting
2. Monthly tracking for cash flow and tax purposes
3. Central control over subscriptions and recurring costs
4. Foundation for future P&L analysis by activity
5. Organized marketing asset management

## Constraints

- Document-focused structure (not a software application)
- Manual file organization with potential for future automation
- Security-sensitive (contains financial records)

## Context Protocol

1. Read `.claude/current-task.md` for THIS session's objective
2. Stay within the defined scope
3. Do NOT implement approaches from historical documentation
4. When uncertain, ask rather than assume

## Current Task

See .claude/current-task.md for current session objective.
