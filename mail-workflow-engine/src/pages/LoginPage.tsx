import { Link } from "react-router-dom";

export function LoginPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-panel p-6">
      <section className="w-full max-w-md rounded border border-line bg-white p-8 shadow-soft">
        <p className="text-sm font-semibold uppercase tracking-wide text-brand">SVK Limited</p>
        <h1 className="mt-2 text-2xl font-semibold text-ink">Mail workflow dashboard</h1>
        <p className="mt-3 text-sm text-slate-600">
          Authentication will be added here when the backend identity provider is connected.
        </p>
        {/* Future authentication, RBAC, and session handling should be implemented through backend APIs. */}
        <div className="mt-6 space-y-3">
          <label className="block text-sm font-medium text-ink" htmlFor="email">
            Email
          </label>
          <input
            id="email"
            type="email"
            disabled
            placeholder="operations@example.com"
            className="w-full rounded border border-line bg-slate-50 px-3 py-2 text-sm text-slate-500"
          />
          <label className="block text-sm font-medium text-ink" htmlFor="password">
            Password
          </label>
          <input
            id="password"
            type="password"
            disabled
            placeholder="Not enabled yet"
            className="w-full rounded border border-line bg-slate-50 px-3 py-2 text-sm text-slate-500"
          />
        </div>
        <Link
          to="/dashboard"
          className="mt-6 inline-flex w-full items-center justify-center rounded bg-brand px-4 py-2 text-sm font-semibold text-white"
        >
          Continue to dashboard
        </Link>
      </section>
    </main>
  );
}
