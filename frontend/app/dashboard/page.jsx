import Card from "../../components/Card";

const upcomingDeadlines = [
  {
    badge: "Exams · High Priority",
    meta: "15 Jan 2027 · 5:00 PM",
    title: "End-Semester Exam Form Submission",
    description:
      "Status: Pending. Checklist: University ID card, fee receipt, and ERP portal confirmation slip.",
    actionLabel: "Export .ics (Week 4)",
    actionHref: "/dashboard",
  },
  {
    badge: "Fees · Medium Priority",
    meta: "22 Jan 2027 · 11:59 PM",
    title: "Hostel & Semester Tuition Fee Window",
    description:
      "Status: In Progress. Checklist: Verify scholarship adjustment and download transaction receipt.",
    actionLabel: "Export .ics (Week 4)",
    actionHref: "/dashboard",
  },
  {
    badge: "Clubs · Verified Notice",
    meta: "28 Jan 2027 · 6:00 PM",
    title: "Campus Developer Club Workshop RSVP",
    description:
      "Status: Done. Published by Club Coordinator — Auditorium Block B, bring laptop with Git installed.",
    actionLabel: "Export .ics (Week 4)",
    actionHref: "/dashboard",
  },
];

export default function DashboardPage() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8 flex flex-col gap-4 border-b border-slate-200 pb-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <span className="inline-block rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-900">
            Student &amp; Coordinator Workspace
          </span>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900">
            Deadline Dashboard
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-slate-600">
            View all upcoming exams, fee deadlines, internship forms, and club announcements in one chronological timeline. Interactive filters, database sync, and role-based posting will be connected in Weeks 3–6.
          </p>
        </div>
        <div className="flex flex-wrap gap-2 text-xs font-semibold">
          <span className="rounded-lg bg-blue-900 px-3 py-2 text-white">All (3)</span>
          <span className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-slate-700">Exams</span>
          <span className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-slate-700">Fees</span>
          <span className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-slate-700">Clubs</span>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {upcomingDeadlines.map((item) => (
          <Card key={item.title} {...item} />
        ))}
      </div>
    </section>
  );
}
