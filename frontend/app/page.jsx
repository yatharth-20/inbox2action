import Hero from "../components/Hero";
import Card from "../components/Card";

const coreFeatures = [
  {
    badge: "AI reader",
    meta: "Gemini API",
    title: "Capture any notice",
    description:
      "Paste a chat message or email, or upload a circular or screenshot, and the key details are pulled out for you.",
    actionLabel: "Open extractor",
    actionHref: "/extractor",
  },
  {
    badge: "Two roles",
    meta: "Student / Coordinator",
    title: "Private and shared schedules",
    description:
      "Students keep their own timeline, and coordinators publish verified announcements for their club or department.",
    actionLabel: "See dashboard",
    actionHref: "/dashboard",
  },
  {
    badge: "Stay organised",
    meta: "Filters",
    title: "Timeline with checklists",
    description:
      "Exams, fees, forms and events appear in date order, each with a countdown and a tick-off list of what to bring.",
    actionLabel: "Browse timeline",
    actionHref: "/dashboard",
  },
  {
    badge: "Calendar",
    meta: ".ics file",
    title: "Add to your calendar",
    description:
      "Export any deadline as an .ics file and open it in Google Calendar or Apple Calendar.",
    actionLabel: "Read more",
    actionHref: "/about",
  },
];

const sampleNotices = [
  {
    badge: "Exams",
    meta: "15 Jan 2027",
    title: "Semester exam form",
    description:
      "Fill in the exam form on the student portal. Keep your no-dues slip and fee receipt ready before 5:00 PM.",
    actionLabel: "Track it",
    actionHref: "/dashboard",
  },
  {
    badge: "Internship",
    meta: "3 Jan 2027",
    title: "Week 2 internship submission",
    description:
      "Upload the Week 2 PDF with wireframes, app screenshots and the GitHub commit history on the submission form.",
    actionLabel: "Track it",
    actionHref: "/dashboard",
  },
  {
    badge: "Clubs",
    meta: "20 Jan 2027",
    title: "Hackathon team registration",
    description:
      "Register a team of up to four with college ID cards and a problem statement choice before registrations close.",
    actionLabel: "Track it",
    actionHref: "/dashboard",
  },
];

export default function HomePage() {
  return (
    <>
      <Hero />

      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-blue-800">
              What it does
            </p>
            <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-slate-900">
              Built so you stop missing dates
            </h2>
          </div>
          <p className="text-sm text-slate-600">
            For undergraduates and club coordinators
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {coreFeatures.map((feature) => (
            <Card key={feature.title} {...feature} />
          ))}
        </div>
      </section>

      <section className="border-t border-slate-200 bg-slate-100/70">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="mb-8">
            <p className="text-xs font-bold uppercase tracking-wider text-blue-800">
              Preview
            </p>
            <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-slate-900">
              Example deadlines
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
