# Project Brief — Inbox2Action

**App Name:** Inbox2Action

**Project Area:** Campus and community services

**One-Line Pitch:** Inbox2Action gathers the deadlines buried in college chats, emails and circulars and lays them out as one simple, role-aware schedule.

**Target User:** Undergraduate students and club coordinators who miss exam dates, fee windows, internship forms and event announcements because the details are scattered across WhatsApp groups, inboxes and long PDF notices.

**Core Features:**
- **Notice Capture:** Paste a message or upload a circular or screenshot.
- **Student and Coordinator Roles:** Students keep a private schedule, while coordinators post verified announcements for their club or department.
- **Timeline View:** Upcoming dates sorted by time, with filters for exams, fees and clubs.
- **Status and Checklists:** Mark tasks pending, in progress or done, see days remaining, and tick off documents, links and venue details.
- **Calendar Export:** Download any deadline as an .ics file for Google or Apple Calendar.

**AI Feature:** A notice reader built on the Google Gemini API, chosen for its free tier and reliable structured output, that turns messy text, PDFs and images into an editable task card with date, time, venue, links and next steps.

**Tech Stack:** Next.js (React) with Tailwind CSS on the frontend; Node.js with Express and MongoDB Atlas on the backend; JWT authentication with role checks; deployed on Vercel and Render.
