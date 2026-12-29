# Inbox2Action

> One schedule for every deadline hiding in your college WhatsApp groups, emails and PDF circulars.

**Program:** TBI-GEU Winter Internship Program 2026–27 (AI-Assisted Full Stack Web Development)  
**Intern:** Yatharth Verma (`TBI-26201563`)  
**Project Area:** Campus and community services  
**Status:** Week 2 — frontend foundations (Next.js App Router + Tailwind CSS)

---

## Why this project

Students and club coordinators receive exam dates, fee windows, internship forms and event updates through many separate channels. Important details get buried and deadlines slip past. Inbox2Action brings them together in one place.

## Planned features

- **Notice capture** — paste a message or upload a circular or screenshot.
- **Student and coordinator roles** — private schedules for students, verified announcements from coordinators.
- **Timeline view** — upcoming dates in time order, filtered by exams, fees or clubs.
- **Status and checklists** — pending / in progress / done, days remaining, and tick-off lists for documents, links and venues.
- **Calendar export** — download any deadline as an `.ics` file.

## AI feature

A notice reader using the **Google Gemini API** that converts messy text, PDFs and images into an editable task card with date, time, venue, links and next steps.

## Tech stack

| Layer | Choice | When |
| --- | --- | --- |
| Frontend | Next.js (React, App Router), Tailwind CSS v4 | Week 2 (done) |
| Backend | Node.js, Express | Week 3 onwards |
| Database | MongoDB Atlas | Week 3 onwards |
| Auth | JWT with role checks | Week 5 |
| AI | Google Gemini API | Week 7 |
| Hosting | Vercel (frontend), Render (backend) | Later weeks |

## Getting started

Frontend skeleton:

```bash
cd frontend
npm install
npm run dev
```

Then open `http://localhost:3000`. Routes available now: `/`, `/dashboard`, `/extractor`, `/about`, `/login`.

Backend setup instructions will be added in Week 3.

## Repository layout

```text
.
├── frontend/     Next.js app (app/ routes, components/ shared UI)
├── backend/      Express + MongoDB + Gemini API (placeholder)
├── docs/         Wireframes, screenshots and weekly submission PDFs
├── PROJECT_BRIEF.md
├── .gitignore
├── LICENSE
└── README.md
```

## Progress

**Week 1 — setup**
- [x] Tools verified, project chosen, brief written and approved
- [x] Repository created and pushed, Vercel connected, Student Developer Pack active

**Week 2 — frontend foundations**
- [x] Six low-fidelity wireframes
- [x] Next.js and Tailwind CSS bootstrapped in `/frontend`
- [x] Shared components: `Navbar`, `Hero`, `Card`, `Footer`
- [x] Home page plus `/dashboard`, `/extractor`, `/about`, `/login`
- [x] Screenshots and Week 2 submission PDF
