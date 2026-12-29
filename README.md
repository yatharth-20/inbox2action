# Inbox2Action

> Inbox2Action turns scattered college WhatsApp messages, emails, and PDF circulars into a clean, role-based campus deadline organizer.

**Program:** TBI-GEU Winter Internship Program 2026–27 (AI-Assisted Full Stack Web Development)  
**Intern:** Yatharth Verma (`TBI-26201563`)  
**Project Area:** Campus and community services  
**Status:** Week 2 — Frontend Foundations (Next.js App Router + Tailwind CSS)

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

- **Frontend:** Next.js (React, App Router)
- **Styling:** Tailwind CSS v4
- **Backend:** Node.js (Express) *(Week 3+)*
- **Database:** MongoDB (Atlas) *(Week 3+)*
- **Authentication:** JWT with role-based access (Student / Club Coordinator) *(Week 5)*
- **AI API:** Google Gemini API *(Week 7)*
- **Deployment:** Vercel (frontend) + Render (backend)

## Setup

### Frontend (Week 2 Skeleton)

```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:3000` to view the running frontend skeleton (`/`, `/dashboard`, `/extractor`, `/about`, `/login`).

### Backend — coming soon

Backend API setup instructions, MongoDB schemas, and `.env.example` will be added in Week 3.

## Repository Structure

```text
.
├── frontend/                  # Next.js App Router + Tailwind CSS frontend
│   ├── app/                   # Routes: /, /dashboard, /extractor, /about, /login
│   └── components/            # Reusable Navbar, Hero, Card, Footer components
├── backend/                   # Node.js (Express) + MongoDB + Gemini API (placeholder)
├── docs/
│   ├── wireframes/            # 6 lo-fi grayscale wireframes (SVG + PDF)
│   ├── screenshots/           # Desktop, mobile, and dashboard app screenshots
│   ├── W1_FS_TBI-26201563.pdf # Week 1 Submission Pack
│   └── W2_FS_TBI-26201563.pdf # Week 2 Submission Pack
├── PROJECT_BRIEF.md           # Approved 200-word Project Brief
├── .gitignore
├── LICENSE
└── README.md
```

## Progress Checklist

### Week 1 — Orientation & Project Setup
- [x] Dev environment verified (VS Code, Node.js, Git, AI coding assistant)
- [x] Project area and app idea locked (`Inbox2Action`)
- [x] 200-word Project Brief finalized (`PROJECT_BRIEF.md`) & PoC approved
- [x] GitHub repository initialized and pushed (`yatharth-20/inbox2action`)
- [x] Vercel connected & GitHub Student Developer Pack active

### Week 2 — Frontend Foundations
- [x] 6 lo-fi grayscale wireframes designed (Home, Dashboard, Detail View, Login/Signup, AI Extractor, Settings)
- [x] Next.js App Router + Tailwind CSS bootstrapped in `/frontend`
- [x] 4 reusable components built in `/frontend/components` (`Navbar`, `Hero`, `Card`, `Footer`)
- [x] Home page + 4 App Router pages (`/dashboard`, `/extractor`, `/about`, `/login`) implemented
- [x] Desktop, mobile, and Dashboard screenshots captured and verified
- [x] Week 2 Submission Pack generated (`docs/W2_FS_TBI-26201563.pdf`)
