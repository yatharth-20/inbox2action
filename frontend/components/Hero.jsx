import Link from "next/link";
import { ArrowRight, Sparkles, CalendarClock, CheckCircle2 } from "lucide-react";

export default function Hero({
  badge = "Campus & Community Services · AI-Powered",
  headline = "Turn Scattered Campus Notices Into One Clean Deadline Timeline",
  subheadline = "Paste messy WhatsApp forwards, college emails, or PDF circulars. Inbox2Action extracts exact dates, venues, links, and checklists into an organized schedule for students and club coordinators.",
  ctaLabel = "Open Dashboard",
  ctaHref = "/dashboard",
  secondaryLabel = "Try AI Extractor",
  secondaryHref = "/extractor",
}) {
  return (
    <section className="relative overflow-hidden border-b border-slate-200 bg-gradient-to-br from-blue-950 via-blue-900 to-slate-900 text-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 sm:py-16 lg:grid-cols-12 lg:items-center lg:px-8 lg:py-20">
        {/* Left Copy */}
        <div className="lg:col-span-7">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-lime-300/30 bg-lime-300/15 px-3 py-1 text-xs font-semibold tracking-wide text-lime-200">
            <Sparkles className="h-3.5 w-3.5" />
            {badge}
          </span>

          <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
            {headline}
          </h1>

          <p className="mt-4 max-w-2xl text-base leading-relaxed text-blue-100 sm:text-lg">
            {subheadline}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Link
              href={ctaHref}
              className="inline-flex items-center gap-2 rounded-lg bg-lime-300 px-5 py-3 text-sm font-bold text-slate-950 shadow-sm transition hover:bg-lime-200"
            >
              <span>{ctaLabel}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>

            <Link
              href={secondaryHref}
              className="inline-flex items-center gap-2 rounded-lg border border-white/25 bg-white/10 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/20"
            >
              <span>{secondaryLabel}</span>
            </Link>
          </div>
        </div>

        {/* Right Preview Visual */}
        <div className="lg:col-span-5">
          <div className="rounded-2xl border border-white/15 bg-white/10 p-5 shadow-xl backdrop-blur">
            <div className="flex items-center justify-between border-b border-white/15 pb-3">
              <span className="text-xs font-semibold uppercase tracking-wider text-blue-200">
                Extracted Task Preview
              </span>
              <span className="rounded-full bg-amber-400/20 px-2.5 py-0.5 text-xs font-semibold text-amber-200">
                Due in 3 days
              </span>
            </div>

            <div className="mt-4 space-y-3">
              <div>
                <h2 className="text-base font-bold text-white">
                  End-Semester Exam Form Submission
                </h2>
                <p className="mt-1 text-xs text-blue-100/90">
                  Source: College Examination Cell PDF Circular
                </p>
              </div>

              <div className="flex flex-wrap gap-2 text-xs">
                <span className="inline-flex items-center gap-1 rounded-md bg-white/15 px-2.5 py-1 text-blue-50">
                  <CalendarClock className="h-3.5 w-3.5 text-lime-300" />
                  15 Jan 2027 · 5:00 PM
                </span>
                <span className="rounded-md bg-white/15 px-2.5 py-1 text-blue-50">
                  Category: Exams
                </span>
              </div>

              <ul className="space-y-1.5 pt-1 text-xs text-blue-100">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-lime-300" />
                  <span>Carry university ID card &amp; fee receipt</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-lime-300" />
                  <span>Submit form on GEU ERP Student Portal</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
