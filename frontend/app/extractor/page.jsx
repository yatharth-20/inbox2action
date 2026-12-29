export default function ExtractorPage() {
  return (
    <section className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <span className="inline-block rounded-full bg-lime-200 px-3 py-1 text-xs font-bold text-slate-900">
        Gemini API integration planned
      </span>
      <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900">
        Notice extractor
      </h1>
      <p className="mt-2 text-sm leading-relaxed text-slate-600">
        This screen will accept a pasted message or an uploaded circular and return the date, time, venue, links and to-do items as an editable card. The backend connection is scheduled for Week 7.
      </p>

      <div className="mt-8 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <label
          htmlFor="notice-input"
          className="block text-sm font-semibold text-slate-800"
        >
          Notice text (not active yet)
        </label>
        <textarea
          id="notice-input"
          rows={6}
          disabled
          placeholder="Example: All 6th semester students must hand in the internship NOC at Admin Block, Room 204, by Friday 10 Jan, 4 PM."
          className="mt-2 w-full rounded-lg border border-slate-300 bg-slate-50 p-3 text-sm text-slate-500"
        />
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <span className="text-xs text-slate-500">
            Text, PDFs and screenshots will be supported
          </span>
          <button
            type="button"
            disabled
            className="rounded-lg bg-blue-900/60 px-5 py-2.5 text-sm font-semibold text-white cursor-not-allowed"
          >
            Extract (coming soon)
          </button>
        </div>
      </div>
    </section>
  );
}
