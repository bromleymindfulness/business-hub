# Course Automation Progress
## Bromley Mindfulness - Implementation Status

**Last Updated:** 20 January 2026  
**Purpose:** Living document tracking progress across all three course automation projects

---

## Quick Status

| Project | Status | Notes |
|---------|--------|-------|
| 1. n8n Infrastructure | ✅ COMPLETE | Running at bromleymindfulness.app.n8n.cloud |
| 2. 🚀 Event Launch Management | ✅ CREATED | Claude project ready for orchestration |
| 3. Course Automation Implementation | 🔄 IN PROGRESS | First workflow complete with enhanced Slack messages |

---

## Project 1: n8n Infrastructure Setup

### Status: ✅ COMPLETE

**Completed:**
- [x] n8n Cloud account created
- [x] Instance running (14-day trial, then paid plan)
- [x] Google Sheets credential configured
- [x] Slack credential configured
- [x] Test workflow verified (reads Event Hub, posts to Slack)

**Access:**
- URL: `https://bromleymindfulness.app.n8n.cloud`
- Hosting: n8n Cloud (managed)
- Cost: Free trial → paid plan TBD

**Note:** Originally attempted Digital Ocean self-hosted but encountered SSL/security issues with the 1-Click App. Switched to n8n Cloud for reliability.

---

## Project 2: 🚀 Event Launch Management (Claude Project)

### Status: ✅ CREATED

**Purpose:** Interactive Claude project for orchestrating event launches (courses, retreats, workshops) at a high level

**Completed:**
- [x] Claude project created
- [x] Named "🚀 Event Launch Management"
- [x] Knowledge files added
- [x] Slack channel `#course-orchestration` created

**To Do:**
- [ ] Configure MCP tools (Google Drive/Sheets, Slack) - as needed

**This project will handle:**
- Event data Q&A (gathering dates, times, venues, etc.)
- Triggering n8n automation workflows at appropriate gates
- Monitoring event state
- Exception handling and judgment calls

**This project will NOT handle:**
- Building automation (that's Project 3, stays in current project)
- Running scheduled tasks (n8n does this)
- Storing state (Google Sheet does this)

**Scope:** Courses initially, then retreats and other events

---

## Project 3: Course Automation Implementation

### Status: 🔄 IN PROGRESS

**Purpose:** Build the actual workflows, integrations, and templates

**Prerequisites:**
- [x] n8n running (Project 1)
- [x] 🚀 Event Launch Management project created (Project 2)
- [x] Slack #course-orchestration channel created
- [ ] Next course dates confirmed (will be entered via Project 2)

### Foundation (to build first)

| # | Deliverable | Status | Notes |
|---|-------------|--------|-------|
| 1 | Event Hub Google Sheet | ✅ | https://docs.google.com/spreadsheets/d/17I_0NrmIPkGUjaH-YiP765dmRWE5-U4yTHi6t0NFy8Y/edit |
| 2 | Master Enrollments Sheet | ✅ | `1NXKNcTcndD8neSLxob8htcd_5jXY1KcJE6Y6SDjY6Fg` - all Tally forms write here |
| 3 | n8n credentials configured | ✅ | Google Sheets, Slack working |

### Phase 1: Core Workflow

| # | Deliverable | Status | Notes |
|---|-------------|--------|-------|
| 4 | Enrollment → Event Hub workflow | ✅ | Triggers on new row, matches on price, increments enrolled_count |
| 5 | Slack notifications | ✅ | Full student details, event title, enrollment count |
| 6 | State tracking | 📲 | Event phase management |

**Workflow: `Enrollment → Event Hub + Slack` (v 1.0) ✅ COMPLETE**

**Nodes:**
1. **Google Sheets Trigger** - Watches Master Enrollments for new rows
2. **Get row(s) in sheet** - Looks up Event Hub by price match
3. **Update row in sheet** - Increments enrolled_count
4. **Slack** - Posts formatted message to #course-orchestration

**Slack Message Format:**
```
🎉 *New Course Enrollment!*

*Event:* {{ $('Get row(s) in sheet').item.json.event_title }}
*Enrolled:* {{ $('Update row in sheet').item.json.enrolled_count }} students

───────────────
*Student Details:*
• *Name:* {{ $('Google Sheets Trigger').item.json["Please enter your full name."] }}
• *Email:* {{ $('Google Sheets Trigger').item.json["Please give us your best email address"] }}
• *Phone:* +{{ $('Google Sheets Trigger').item.json["You will only ever be called if there are last-minute changes to the training or if there is something urgent we need to tell you about."] }}

*Goal:*
> {{ $('Google Sheets Trigger').item.json["Can you please share your goal for the day, or tell us what you would like to achieve by completing it?"] || "Not provided" }}

*Payment:* £{{ $('Google Sheets Trigger').item.json["Untitled payment (price)"] }}
```

**Tested:** 20 January 2026 - Enrollment count increments correctly (tested 0→1→2)

### Phase 2: Pre-Course Communications

| # | Deliverable | Status | Notes |
|---|-------------|--------|-------|
| 7 | Welcome sequence | 📲 | Post-enrollment emails |
| 8 | Confirmation PDF generation | 📲 | Auto-generate from template |
| 9 | Reminder sequence | 📲 | 1 week, 1 day before |

### Phase 3: Post-Course

| # | Deliverable | Status | Notes |
|---|-------------|--------|-------|
| 10 | Post-course sequence | 📲 | Handout + follow-up |
| 11 | TMC conversion nudge | 📲 | +1 week post-course |
| 12 | Feedback request | 📲 | +2 weeks post-course |

### Phase 4: Marketing Glue (Future)

| # | Deliverable | Status | Notes |
|---|-------------|--------|-------|
| 13 | Social post triggers | 📲 | Queue Publer posts |
| 14 | Newsletter triggers | 📲 | MailerLite segments |

---

## Next Actions

### Immediate
1. [x] ~~Enhance Slack message~~ - ✅ COMPLETE (20 Jan 2026)
2. [ ] Clean up test data from Event Hub and Master Enrollments
3. [ ] Add MailerLite credential to n8n

### This Week
4. [ ] Add first real event to Event Hub (when course dates confirmed)
5. [ ] Connect real Tally form to Master Enrollments Sheet
6. [ ] Test with real enrollment

### When Ready to Launch First Course
7. [ ] Use 🚀 Event Launch Management project to enter course data
8. [ ] Test full flow with real enrollment

### Phase 2 Planning
9. [ ] Design welcome email sequence
10. [ ] Create confirmation PDF template
11. [ ] Build MailerLite automation workflow in n8n

---

## Key Resources

| Resource | Location | Purpose |
|----------|----------|---------|
| Workflow Map v1.0 | Project file | Authoritative process documentation |
| Project Plans | Project file | Three-project structure and deliverables |
| n8n | bromleymindfulness.app.n8n.cloud | Automation engine |
| Event Hub | `17I_0NrmIPkGUjaH-YiP765dmRWE5-U4yTHi6t0NFy8Y` | State tracking |
| Master Enrollments | `1NXKNcTcndD8neSLxob8htcd_5jXY1KcJE6Y6SDjY6Fg` | All Tally submissions |
| Slack | #course-orchestration | Notifications |

---

## Architecture Reference

```
┌─────────────────────────────────────────────────────────────────┐
│                        ROBERT                                    │
│  Decisions • Approvals • Venue booking • Final review            │
└──────────────────────────────┬──────────────────────────────────┘
                               │
                               ▼
┌─────────────────────────────────────────────────────────────────┐
│         CLAUDE PROJECT: 🚀 Event Launch Management               │
│  Q&A for event setup • Trigger workflows • Handle exceptions     │
└──────────────────────────────┬──────────────────────────────────┘
                               │
         ┌─────────────────────┼─────────────────────┐
         ▼                     ▼                     ▼
┌─────────────────┐ ┌─────────────┐ ┌─────────────────┐
│  Google Sheets  │ │    n8n      │ │     Slack       │
│                 │ │   (cloud)   │ │ #course-orch    │
│ • Event Hub     │ │             │ │                 │
│ • Master        │ │ • Triggers  │ │ • Enrollments   │
│   Enrollments   │ │   on sheet  │ │ • Phase changes │
│                 │ │ • Emails    │ │ • Errors        │
└─────────────────┘ └─────────────┘ └─────────────────┘
                               │
                               ▼
              ┌────────────────────────┐
              │   External Services    │
              │ Tally • Stripe • Mail  │
              │ Publer • Zoom          │
              └────────────────────────┘
```

**Data Flow (Enrollment) - WORKING ✅:**
```
Tally Form → Master Enrollments Sheet → n8n Trigger → Event Hub Update → Slack
                                              │
                                              └── Matches on PRICE (unique per event)
```

---

## Session Log

| Date | Session | Key Outcomes |
|------|---------|--------------|
| 13-16 Jan 2026 | Discovery & Planning | Workflow mapped, architecture decided, 3 projects defined |
| 16 Jan 2026 | Infrastructure | n8n deployed to Digital Ocean (later abandoned) |
| 16 Jan 2026 | Project Setup | 🚀 Event Launch Management Claude project created |
| 19 Jan 2026 | Infrastructure v2 | Switched to n8n Cloud, credentials configured, Event Hub created |
| 19 Jan 2026 | Architecture Decision | Changed to Master Enrollments Sheet approach (Google Sheets trigger, not Tally webhook) |
| 20 Jan 2026 | First Workflow Complete | Built and tested `Enrollment → Event Hub + Slack` workflow. Matches on price, increments count, posts to Slack. |
| 20 Jan 2026 | **Slack Enhancement Complete** | Added full student details to Slack message (name, email, phone, goal, payment). Tested increment 0→1→2. |

---

*This document should be updated at the end of each working session.*
