import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function Card({
  title,
  description,
  image,
  badge,
  meta,
  actionLabel,
  actionHref,
}) {
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition hover:border-blue-300 hover:shadow-md">
      {image && (
        <div className="h-36 w-full overflow-hidden border-b border-slate-100 bg-slate-100">
          <img
            src={image}
            alt={title}
            className="h-full w-full object-cover"
          />
        </div>
      )}

      <div className="flex flex-1 flex-col p-5">
        {(badge || meta) && (
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs">
            {badge && (
              <span className="rounded-full bg-blue-50 px-2.5 py-0.5 font-semibold text-blue-800">
                {badge}
              </span>
            )}
            {meta && <span className="font-medium text-slate-500">{meta}</span>}
          </div>
        )}

        <h3 className="text-base font-bold text-slate-900">{title}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">
          {description}
        </p>

        {actionLabel && actionHref && (
          <div className="mt-4 pt-3 border-t border-slate-100">
            <Link
              href={actionHref}
              className="inline-flex items-center gap-1 text-sm font-semibold text-blue-800 hover:text-blue-600"
            >
              <span>{actionLabel}</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        )}
      </div>
    </article>
  );
}
