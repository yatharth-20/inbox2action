# Inbox2Action

> **Campus Notice & Deadline Organizer** — Turn scattered WhatsApp messages, emails, and college PDF circulars into a clean personal schedule.

**Program:** TBI-GEU Winter Internship Program 2026  
**Project Area:** Productivity / Campus Life (Open Innovation)  
**Status:** Week 1 — Orientation & Project Setup

---

## Problem

Exam dates, fee deadlines, internship forms, and club updates frequently get lost inside busy WhatsApp groups, email threads, and long PDF circulars.

## Target Users

College students and club coordinators tracking academic, placement, and event deadlines across multiple channels.

## Core Features

1. **Quick Notice Input** — Paste raw chat/email text or upload PDF circulars and screenshots.
2. **Deadline Timeline** — View upcoming dates in a chronological list and monthly calendar, filtered by category.
3. **Priority Tracking** — Track status (`Pending`, `In Progress`, `Done`) with countdown badges for approaching dates.
4. **Calendar Sync (`.ics`)** — Export any deadline to Google Calendar or Apple Calendar in one click.
5. **Requirement Checklists** — Keep room numbers, portal links, and required documents attached as checkable items.

## AI Feature

- **Automated Notice Extractor:** Reads messy messages or PDFs and pulls out the exact date, time, venue, links, and action steps into an editable task card.

## Planned Tech Stack

- **Frontend:** Next.js (React) + Tailwind CSS
- **Backend / API:** Node.js (Next.js API Routes)
- **Hosting & Version Control:** Vercel + GitHub

## Repository Structure

```text
.
├── PROJECT_BRIEF.md          # ~200-word Project Brief for PoC approval
├── docs/
│   ├── week1-submission.html # Source template for Week 1 PDF
│   └── Week1_Submission.pdf  # Ready-to-submit Week 1 PDF
├── .gitignore
├── LICENSE
└── README.md
```

## Week 1 Checklist

- [x] Dev environment verified (VS Code, Node.js, Git)
- [x] Project area and app idea locked (`Inbox2Action`)
- [x] ~200-word Project Brief finalized (`PROJECT_BRIEF.md`)
- [x] GitHub repository initialized and pushed (`yatharth-20/inbox2action`)
- [x] Week 1 Submission PDF generated (`docs/Week1_Submission.pdf`)
- [ ] PoC approval on Project Brief
- [x] Connect Vercel & activate GitHub Student Developer Pack
