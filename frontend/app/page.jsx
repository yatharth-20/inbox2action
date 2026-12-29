import Hero from "../components/Hero";
import Card from "../components/Card";

const coreFeatures = [
  {
    badge: "AI Extraction",
    meta: "Gemini API",
    title: "Quick Notice Input",
    description:
      "Paste messy WhatsApp messages, forwarded emails, or upload college PDF circulars and screenshots to automatically extract dates, venues, and links.",
    actionLabel: "Open AI Extractor",
    actionHref: "/extractor",
  },
  {
    badge: "Role-Based",
    meta: "Student · Coordinator",
    title: "Verified Campus Updates",
    description:
      "Students manage personal academic timelines while club coordinators publish verified campus announcements directly to student feeds.",
    actionLabel: "View Dashboard",
    actionHref: "/dashboard",
  },
  {
    badge: "Organization",
    meta: "Filters & Badges",
    title: "Deadline Timeline & Checklists",
    description:
      "Track exams, fee deadlines, internship forms, and club events in chronological order with countdown badges and checkable document lists.",
    actionLabel: "Explore Timeline",
    actionHref: "/dashboard",
  },
  {
    badge: "Calendar Sync",
    meta: ".ics Export",
    title: "One-Click Calendar Export",
    description:
      "Download any campus deadline as a standard .ics calendar invite and add it straight to Google Calendar or Apple Calendar in seconds.",
    actionLabel: "Learn More",
    actionHref: "/about",
  },
];

const sampleNotices = [
  {
    badge: "Exams",
    meta: "Due 15 Jan 2027",
    title: "End-Semester Examination Form",
    description:
      "Submit your semester exam form via the GEU ERP portal with no-dues clearance and fee receipt before 5:00 PM.",
    actionLabel: "Track in Dashboard",
    actionHref: "/dashboard",
  },
  {
    badge: "Internship",
    meta: "Due 03 Jan 2027",
    title: "TBI-GEU Week 2 Frontend Submission",
    description:
      "Upload W2_FS_TBI-26201563.pdf with Figma wireframes, running Next.js skeleton screenshots, and GitHub commit history.",
    actionLabel: "Track in Dashboard",
    actionHref: "/dashboard",
  },
  {
    badge: "Clubs",
    meta: "Due 20 Jan 2027",
    title: "IEEE Student Branch Hackathon Registration",
    description:
      "Register teams of up to 4 members with college ID cards and problem statement preferences before the registration portal closes.",
    actionLabel: "Track in Dashboard",
    actionHref: "/dashboard",
  },
];

export default function HomePage() {
  return (
    <>
      <Hero />

      {/* Core Features Grid */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-blue-800">
              Core Capabilities
            </p>
            <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-slate-900">
              Everything You Need to Never Miss a Campus Deadline
            </h2>
          </div>
          <p className="text-sm text-slate-600">
            Built for undergraduate students &amp; club coordinators
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {coreFeatures.map((feature) => (
            <Card key={feature.title} {...feature} />
          ))}
        </div>
      </section>

      {/* Upcoming Sample Deadlines */}
      <section className="border-t border-slate-200 bg-slate-100/70">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="mb-8">
            <p className="text-xs font-bold uppercase tracking-wider text-blue-800">
              Preview Timeline
            </p>
            <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-slate-900">
              Sample Extracted Campus Notices
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {sampleNotices.map((notice) => (
              <Card key={notice.title} {...notice} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
