import Link from "next/link";
import { Github, Mail, Globe, Inbox } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-8 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
        <div>
          <div className="flex items-center gap-2 text-base font-bold text-slate-900">
            <span className="flex h-7 w-7 items-center justify-center rounded-md bg-blue-900 text-lime-300">
              <Inbox className="h-4 w-4" />
            </span>
            <span>Inbox2Action</span>
          </div>
          <p className="mt-1.5 text-xs text-slate-500">
            © 2026 Inbox2Action · TBI-GEU Winter Internship Program 2026–27
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-5 text-sm font-medium text-slate-600">
          <Link href="/" className="hover:text-blue-800">
            Home
          </Link>
          <Link href="/dashboard" className="hover:text-blue-800">
            Dashboard
          </Link>
          <Link href="/extractor" className="hover:text-blue-800">
            AI Extractor
          </Link>
          <Link href="/about" className="hover:text-blue-800">
            About
          </Link>
          <Link href="/login" className="hover:text-blue-800">
            Login
          </Link>
        </div>

        <div className="flex items-center gap-3">
          <a
            href="https://github.com/yatharth-20/inbox2action"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub Repository"
            className="rounded-lg border border-slate-200 p-2 text-slate-600 transition hover:border-blue-300 hover:text-blue-800"
          >
            <Github className="h-4 w-4" />
          </a>
          <a
            href="mailto:vermayath2023@gmail.com"
            aria-label="Email Contact"
            className="rounded-lg border border-slate-200 p-2 text-slate-600 transition hover:border-blue-300 hover:text-blue-800"
          >
            <Mail className="h-4 w-4" />
          </a>
          <Link
            href="/about"
            aria-label="Project Website"
            className="rounded-lg border border-slate-200 p-2 text-slate-600 transition hover:border-blue-300 hover:text-blue-800"
          >
            <Globe className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </footer>
  );
}
