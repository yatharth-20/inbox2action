# Inbox2Action

> **Messy Notice & Deadline Extractor** — Turn unstructured WhatsApp messages, emails, and PDF circulars into structured tasks, reminders, and calendar events in one click.

**Program:** TBI-GEU Winter Internship Program 2026  
**Project Area:** Productivity / Campus Life (Open Innovation)  
**Status:** Week 1 — Orientation & Project Setup

---

## Problem Statement

Important dates—exam schedules, fee deadlines, internship submissions, and club events—frequently get buried in long WhatsApp groups, forwarded emails, and dense PDF circulars.

## Target User

College students and club coordinators managing multiple academic, placement, and extracurricular deadlines across fragmented communication channels.

## Core Features

1. **Multi-Format Input** — Paste raw WhatsApp/email text or upload circular PDFs and screenshots.
2. **Unified Deadline Calendar** — View all extracted deadlines in one clean, filterable timeline and calendar view.
3. **Priority Reminders** — Highlight urgent upcoming dates with countdown badges and task status tracking.
4. **One-Click Calendar Export** — Export any extracted deadline as an `.ics` file for instant Google Calendar / Apple Calendar sync.
5. **Action Checklists** — Track required documents, portal links, and submission steps for every notice.

## AI Feature

- **AI Deadline & Action Extractor:** Parses messy WhatsApp messages, emails, or PDF circulars into structured actionable items containing exact dates, times, venues, links, and required documents.

## Planned Tech Stack

- **Frontend:** Next.js (React) + Tailwind CSS
- **Backend / API:** Node.js (Next.js API Routes)
- **AI Integration:** LLM API for structured extraction of dates, tasks, venues, and document requirements
- **Hosting & CI/CD:** Vercel + GitHub

## Repository Structure

```text
.
├── PROJECT_BRIEF.md          # 200-word Project Brief for PoC approval
├── docs/
│   ├── week1-submission.html # Source template for Week 1 PDF
│   └── Week1_Submission.pdf  # Ready-to-submit Week 1 PDF
├── .gitignore
└── README.md
```

## Week 1 Checklist

- [x] Dev environment verified (VS Code, Node.js, Git)
- [x] Project area and app idea locked (`Inbox2Action`)
- [x] 200-word Project Brief written (`PROJECT_BRIEF.md`)
- [x] Local Git repository initialized
- [x] Week 1 Submission PDF generated (`docs/Week1_Submission.pdf`)
- [ ] PoC approval on Project Brief
- [ ] Push repository to GitHub & connect Vercel
