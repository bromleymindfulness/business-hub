# Course Automation Project Plans
## Bromley Mindfulness - Event Launch Automation

**Created:** 16 January 2026  
**Updated:** 20 January 2026  
**Status:** Projects 1 & 2 complete, Project 3 Phase 1 core workflow complete

---

## Overview

Three distinct projects to implement event launch automation:

| Project | Purpose | Status |
|---------|---------|--------|
| **1. n8n Infrastructure Setup** | Get n8n running | ✅ COMPLETE |
| **2. 🚀 Event Launch Management** | Ongoing Claude project for orchestration | ✅ CREATED |
| **3. Course Automation Implementation** | Build the actual workflows | 🔄 Phase 1 Complete |

**Scope:** Initially built for 5-week MBR courses, designed to extend to retreats and other events.

---

## Project 1: n8n Infrastructure Setup

### Status: ✅ COMPLETE

**Delivered:**
- n8n Cloud instance running
- Accessible at `https://bromleymindfulness.app.n8n.cloud`
- Google Sheets and Slack credentials configured and tested

**Note:** Originally deployed to Digital Ocean but encountered SSL issues. Switched to n8n Cloud for reliability.

---

## Project 2: 🚀 Event Launch Management (Claude Project)

### Status: ✅ CREATED

**Purpose:** The ongoing Claude Desktop project for managing event launches at a high level

**Scope:** Courses, retreats, workshops, and other events

### Project Description
```
🚀 Event Launch Management for Bromley Mindfulness

This project manages the launch of events including:
- 5-week Mindfulness-Based Resilience courses
- Day retreats
- Workshops
- Other events as needed

It serves as the intelligent layer for:
- Interactive event data gathering (Q&A to complete event details)
- Triggering and monitoring n8n automation workflows
- Handling exceptions and decisions that need human judgment
- Providing visibility into event state across the pipeline

The project works alongside:
- n8n (automation engine at bromleymindfulness.app.n8n.cloud)
- Event Hub Google Sheet (state tracking)
- Master Enrollments Sheet (all Tally submissions)
- Slack #course-orchestration (notifications)

Key workflow phases:
- Phase 1: Event Definition (venue, dates, Zoom, calendar)
- Phase 2: Booking Setup (Tally form, integrations)
- Phase 3: Publish (website, social platforms)
- Phase 4: Announce (newsletter, scheduled posts)
- Phase 5: Promote (paid ads - optional)
- Phase 6: Enrollment Management (confirmations, communications)
- Phase 7: Deliver (out of scope)
- Phase 8: Post-Event (follow-up, TMC conversion, feedback)
```

### Project Knowledge Files

| File | Purpose | Status |
|------|---------|--------|
| `course-launch-workflow-map_v1_0.md` | Complete workflow documentation | ✅ Added |
| `course-automation-progress.md` | Living status document | ✅ Added |
| `course-automation-project-plans.md` | This document | ✅ Added |

### MCP Tools Required
- Google Drive/Sheets (read/write event data, Event Hub)
- Slack (send notifications, receive status updates)
- n8n API access (trigger workflows, check execution status)

### What This Project Does
- Guides Robert through event setup Q&A
- Validates event data before triggering automation
- Kicks off n8n workflows at appropriate gates
- Monitors progress and surfaces issues
- Handles edge cases requiring judgment
- Provides single interface for event launch management

### What This Project Does NOT Do
- Build automation (that's Project 3)
- Run scheduled automations (n8n does this)
- Store persistent state (Google Sheet does this)
- Send emails directly (n8n/MailerLite do this)
- Process payments (Tally/Stripe do this)

---

## Project 3: Course Automation Implementation

### Status: 🔄 IN PROGRESS - Phase 1 Complete

**Purpose:** Build the actual automation - workflows, integrations, templates

**Scope:** Implementation work - stays in MBR Course Management Claude project

### Foundation Deliverables

| # | Deliverable | Status | Description |
|---|-------------|--------|-------------|
| 1 | Event Hub Google Sheet | ✅ | `17I_0NrmIPkGUjaH-YiP765dmRWE5-U4yTHi6t0NFy8Y` |
| 2 | Master Enrollments Sheet | ✅ | `1NXKNcTcndD8neSLxob8htcd_5jXY1KcJE6Y6SDjY6Fg` |
| 3 | n8n credentials | ✅ | Google Sheets, Slack configured |

### Phase 1: Core Workflow ✅ COMPLETE

| # | Deliverable | Trigger | Action | Status |
|---|-------------|---------|--------|--------|
| 4 | Enrollment workflow | Google Sheets (new row) | Match on price, update Event Hub, notify Slack | ✅ |
| 5 | Slack notifications | Enrollment | Post to #course-orchestration with full details | ✅ |
| 6 | State tracking | Sheet change | Update event phase/status | 📲 |

**Workflow: `Enrollment → Event Hub + Slack` (v 1.0) ✅**

**Nodes:**
1. **Google Sheets Trigger** - Watches Master Enrollments for new rows
2. **Get row(s) in sheet** - Looks up Event Hub by price match
3. **Update row in sheet** - Increments enrolled_count
4. **Slack** - Posts formatted message to #course-orchestration

**Slack Message Contains:**
- Event title
- Current enrollment count
- Student name, email, phone
- Student's goal for the course
- Payment amount

**Tested:** 20 January 2026 - Full workflow working, enrollment count increments correctly

### Phase 2: Pre-Course Communications

| # | Deliverable | Trigger | Action | Status |
|---|-------------|---------|--------|--------|
| 7 | Welcome sequence | New enrollment | Email series: welcome → prep → reminders | 📲 |
| 8 | Confirmation PDF | 2-3 weeks before | Generate PDF with event details | 📲 |
| 9 | Reminder sequence | Scheduled | 1 week, 1 day before reminders | 📲 |

### Phase 3: Post-Course

| # | Deliverable | Trigger | Action | Status |
|---|-------------|---------|--------|--------|
| 10 | Post-course sequence | Course end date | Handout → follow-up emails | 📲 |
| 11 | TMC conversion | +1 week post-course | Nudge to join The Meditation Course | 📲 |
| 12 | Feedback request | +2 weeks post-course | Request review/feedback | 📲 |

### Phase 4: Marketing Glue (Future)

| # | Deliverable | Trigger | Action | Status |
|---|-------------|---------|--------|--------|
| 13 | Social triggers | Event created | Queue Publer posts | 📲 |
| 14 | Newsletter triggers | Event announced | Add segment to MailerLite | 📲 |

### Implementation Approach
- Build for the next actual course (real data, real deadlines)
- Document what we automate vs do manually
- Iterate based on what works
- Design with event_type field from start (courses, retreats, workshops)
- Add marketing automation once core is solid

---

## Architecture Summary

```
┌─────────────────────────────────────────────────────────────────┐
│                        YOU (Robert)                              │
│                                                                  │
│  • Decisions, approvals, exceptions                              │
│  • Venue booking (manual for now)                                │
│  • Final review before major actions                             │
└──────────────────────────────┬──────────────────────────────────┘
                               │
                               ▼
┌─────────────────────────────────────────────────────────────────┐
│           CLAUDE PROJECT: 🚀 Event Launch Management             │
│                                                                  │
│  • Interactive Q&A for event setup                               │
│  • Triggers n8n workflows                                        │
│  • Handles judgment calls                                        │
│  • Exception handling                                            │
└──────────────────────────────┬──────────────────────────────────┘
                               │
              ┌────────────────┼────────────────┐
              ▼                ▼                ▼
┌─────────────────┐ ┌─────────────┐ ┌─────────────────┐
│  Google Sheets  │ │    n8n      │ │     Slack       │
│                 │ │   (cloud)   │ │ #course-orch    │
│ • Event Hub     │ │             │ │                 │
│ • Master        │ │ • Watches   │ │ • Enrollments   │
│   Enrollments   │ │   Master    │ │ • Phase changes │
│                 │ │   Sheet     │ │ • Errors        │
│                 │ │ • Updates   │ │ • Approvals     │
│                 │ │   Event Hub │ │                 │
└─────────────────┘ └─────────────┘ └─────────────────┘
                               │
                               ▼
              ┌────────────────────────┐
              │    External Services    │
              │                         │
              │ • Tally.so (forms)      │
              │ • Stripe (payments)     │
              │ • MailerLite (email)    │
              │ • Publer (social)       │
              │ • Zoom (meetings)       │
              └────────────────────────┘
```

**Data Flow (Enrollment) - WORKING ✅:**
```
Student → Tally Form → Master Enrollments Sheet
                              ↓
                    n8n triggers on new row
                              ↓
                    Match event by PRICE
                              ↓
                    ┌─────────┴─────────┐
                    ↓                   ↓
              Event Hub            Slack notification
           (increment count)     (#course-orchestration)
```

---

## Next Steps

### Immediate (Before Next Course)
1. [ ] Clean up test data from Event Hub and Master Enrollments
2. [ ] Connect real Tally form to Master Enrollments Sheet
3. [ ] Add real event to Event Hub when course dates confirmed
4. [ ] Add MailerLite credential to n8n

### Phase 2 Implementation
5. [ ] Design welcome email sequence (content and timing)
6. [ ] Create confirmation PDF template with variable fields
7. [ ] Build MailerLite integration in n8n
8. [ ] Create automated email workflow

### When Ready for First Course
9. [ ] Use 🚀 Event Launch Management to enter course data
10. [ ] Work through full launch cycle
11. [ ] Document gaps and iterate

---

## Reference: Key URLs and Accounts

| Service | URL/Account | Purpose |
|---------|-------------|---------|
| n8n | `https://bromleymindfulness.app.n8n.cloud` | Automation engine |
| Event Hub | `17I_0NrmIPkGUjaH-YiP765dmRWE5-U4yTHi6t0NFy8Y` | State tracking |
| Master Enrollments | `1NXKNcTcndD8neSLxob8htcd_5jXY1KcJE6Y6SDjY6Fg` | All Tally submissions |
| Google Drive | robert@bromleymindfulness.com | Event data |
| Google Calendar | robert@bromleymindfulness.com | Event scheduling |
| Slack | #course-orchestration | Notifications |
| Tally.so | [existing account] | Booking forms |
| MailerLite | [existing account] | Email sequences |
| Publer | [existing account] | Social scheduling |
| GoDaddy | bromleymindfulness.com | DNS, website |

---

*Document updated 20 January 2026 - Phase 1 core workflow complete and tested.*
