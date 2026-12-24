# Inbox2Action

> Inbox2Action turns scattered college WhatsApp messages, emails, and PDF circulars into a clean, role-based campus deadline organizer.

**Program:** TBI-GEU Winter Internship Program 2026–27 (AI-Assisted Full Stack Web Development)  
**Intern:** Yatharth Verma (`TBI-26201563`)  
**Project Area:** Campus and community services  
**Status:** Week 1 — Orientation & Project Setup

---

## Problem & Target Users

Undergraduate students and student club coordinators at universities juggle exam schedules, fee deadlines, internship forms, and club events across busy chat groups, email threads, and long PDF circulars, frequently missing critical dates.

## Core Features

- **Quick Notice Input:** Paste raw text or upload college PDF circulars and screenshots for instant parsing.
- **Role-Based Accounts:** Students manage personal schedules while club coordinators publish verified campus announcements.
- **Deadline Timeline:** View upcoming dates in a chronological list and calendar, filtered by exams, fees, or clubs.
- **Priority & Checklists:** Track task status with countdown badges, portal links, room numbers, and document checklists.
- **Calendar Sync (.ics):** Export any deadline to Google or Apple Calendar in one click.

## AI Feature

- **Automated Notice Extractor:** Powered by the **Google Gemini API** to extract dates, times, venues, links, and action steps from messy text, PDFs, and screenshots into structured JSON task cards.

## Tech Stack

- **Frontend:** Next.js (React)
- **Styling:** Tailwind CSS
- **Backend:** Node.js (Express)
- **Database:** MongoDB (Atlas)
- **Authentication:** JWT with role-based access (Student / Club Coordinator)
- **AI API:** Google Gemini API
- **Deployment:** Vercel (frontend) + Render (backend)

## Setup — coming soon

Local setup instructions, environment variable templates, and run scripts for `/frontend` and `/backend` will be added in Week 2 once the Project Brief is approved by the PoC.

## Repository Structure

```text
.
├── frontend/                  # Next.js + Tailwind CSS application (placeholder)
├── backend/                   # Node.js (Express) + MongoDB + Gemini API (placeholder)
├── docs/
│   ├── week1-submission.html  # Source template for Week 1 Submission Pack
│   └── W1_FS_TBI-26201563.pdf # Ready-to-submit Week 1 PDF
├── PROJECT_BRIEF.md           # 200-word Project Brief for PoC approval
├── .gitignore
├── LICENSE
└── README.md
```

## Week 1 Checklist

- [x] Dev environment verified (VS Code, Node.js, Git, AI coding assistant)
- [x] Project area and app idea locked (`Inbox2Action`)
- [x] 200-word Project Brief finalized (`PROJECT_BRIEF.md`)
- [x] Folder structure initialized (`/frontend`, `/backend`) with `.gitignore` and `README.md`
- [x] GitHub repository pushed (`yatharth-20/inbox2action`)
- [x] Vercel connected & GitHub Student Developer Pack active
- [x] Week 1 Submission Pack generated (`docs/W1_FS_TBI-26201563.pdf`)
- [ ] PoC approval on Project Brief
