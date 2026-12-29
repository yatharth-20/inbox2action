export default function LoginPage() {
  return (
    <section className="mx-auto flex max-w-md flex-col justify-center px-4 py-12 sm:px-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm">
        <h1 className="text-2xl font-extrabold tracking-tight text-slate-900">
          Sign In to Inbox2Action
        </h1>
        <p className="mt-2 text-sm text-slate-600">
          Role-based JWT authentication for Students and Club Coordinators will be connected in Week 5. This is the Week 2 route shell.
        </p>

        <form className="mt-6 space-y-4">
          <div>
            <label htmlFor="email" className="block text-xs font-semibold uppercase tracking-wide text-slate-600">
              University Email
            </label>
            <input
              id="email"
              type="email"
              disabled
              placeholder="student@geu.ac.in"
              className="mt-1.5 w-full rounded-lg border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-500"
            />
          </div>

          <div>
            <label htmlFor="password" className="block text-xs font-semibold uppercase tracking-wide text-slate-600">
              Password
            </label>
            <input
              id="password"
              type="password"
              disabled
              placeholder="••••••••"
              className="mt-1.5 w-full rounded-lg border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-500"
            />
          </div>

          <button
            type="button"
            disabled
            className="w-full rounded-lg bg-blue-900/60 py-2.5 text-sm font-semibold text-white cursor-not-allowed"
          >
            Sign In (Auth Coming in Week 5)
          </button>
        </form>
      </div>
    </section>
  );
}
