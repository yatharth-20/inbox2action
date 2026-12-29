import Card from "../../components/Card";

const upcomingDeadlines = [
  {
    badge: "Exams · High",
    meta: "15 Jan 2027, 5:00 PM",
    title: "Semester exam form",
    description:
      "Pending. Bring your ID card and fee receipt, and keep the portal confirmation slip.",
    actionLabel: "Calendar export (Week 4)",
    actionHref: "/dashboard",
  },
  {
    badge: "Fees · Medium",
    meta: "22 Jan 2027, 11:59 PM",
    title: "Tuition and hostel fee window",
    description:
      "In progress. Confirm the scholarship adjustment and save the payment receipt.",
    actionLabel: "Calendar export (Week 4)",
    actionHref: "/dashboard",
  },
  {
    badge: "Clubs · Verified",
    meta: "28 Jan 2027, 6:00 PM",
    title: "Developer club workshop",
    description:
      "Done. Posted by the club coordinator: Auditorium Block B, laptop with Git installed.",
    actionLabel: "Calendar export (Week 4)",
    actionHref: "/dashboard",
  },
];

export default function DashboardPage() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8 flex flex-col gap-4 border-b border-slate-200 pb-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <span className="inline-block rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-900">
            Student and coordinator view
          </span>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900">
            Deadlines
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-slate-600">
            Everything due soon, in date order. These are sample entries for now; working filters, saved data and coordinator posting arrive in Weeks 3 to 6.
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
