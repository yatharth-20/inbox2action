export default function AboutPage() {
  return (
    <section className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <span className="inline-block rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-900">
        TBI-GEU Winter Internship 2026–27
      </span>
      <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900">
        About Inbox2Action
      </h1>
      <p className="mt-3 text-base leading-relaxed text-slate-600">
        Inbox2Action is a campus tool for students and club coordinators. It collects deadlines that arrive as chat messages, emails and PDF circulars and shows them as one personal schedule.
      </p>

      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="text-base font-bold text-slate-900">Technology</h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            The interface uses Next.js and Tailwind CSS. The server side will use Node.js, Express and MongoDB Atlas, with JWT sign-in and the Google Gemini API for reading notices.
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="text-base font-bold text-slate-900">Roadmap</h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            Week 2 delivered the frontend skeleton and shared components. Next come the REST API and database, authentication, notice extraction and deployment.
          </p>
        </div>
      </div>
    </section>
  );
}
