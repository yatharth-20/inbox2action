export default function AboutPage() {
  return (
    <section className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <span className="inline-block rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-900">
        TBI-GEU Winter Internship Program 2026–27
      </span>
      <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900">
        About Inbox2Action
      </h1>
      <p className="mt-3 text-base leading-relaxed text-slate-600">
        Inbox2Action is a campus and community services web application designed to help undergraduate students and student club coordinators turn messy WhatsApp messages, emails, and PDF circulars into a clean personal schedule.
      </p>

      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="text-base font-bold text-slate-900">Planned Tech Stack</h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            Next.js (React) and Tailwind CSS on the frontend, Node.js (Express) and MongoDB Atlas on the backend, JWT role-based authentication, and the Google Gemini API for automated notice extraction.
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="text-base font-bold text-slate-900">Development Roadmap</h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            Week 2 establishes the responsive frontend skeleton and core reusable components. Upcoming weeks add backend REST APIs, MongoDB schemas, JWT auth, Gemini extraction, and deployment on Vercel + Render.
          </p>
        </div>
      </div>
    </section>
  );
}
