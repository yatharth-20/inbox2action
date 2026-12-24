# Project Brief — Inbox2Action

**App Name:** Inbox2Action

**Project Area:** Campus and community services

**One-Line Pitch:** Inbox2Action turns scattered college WhatsApp messages, emails, and PDF circulars into a clean, role-based campus deadline organizer.

**Target User:** Undergraduate students and student club coordinators at universities who juggle exam schedules, fee deadlines, internship forms, and club events across busy chat groups, email threads, and long PDF circulars, frequently missing critical dates.

**Core Features:**
- **Quick Notice Input:** Paste raw text or upload college PDF circulars and screenshots for instant parsing.
- **Role-Based Accounts:** Students manage personal schedules while club coordinators publish verified campus announcements.
- **Deadline Timeline:** View upcoming dates in a chronological list and calendar, filtered by exams, fees, or clubs.
- **Priority & Checklists:** Track task status with countdown badges, portal links, room numbers, and document checklists.
- **Calendar Sync (.ics):** Export any deadline to Google or Apple Calendar in one click.

**AI Feature:** Automated Notice Extractor powered by the Google Gemini API, chosen for its generous free tier and reliable structured JSON extraction from messy text, PDFs, and screenshots into editable task cards.

**Tech Stack:** Frontend: Next.js (React); Styling: Tailwind CSS; Backend: Node.js (Express); Database: MongoDB (Atlas); Auth: JWT with role-based access; Deployment: Vercel (frontend) + Render (backend).
