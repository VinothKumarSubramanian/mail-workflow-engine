import { NavLink, Outlet } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import { setSidebarOpen } from "../store/workflowUiSlice";

const navItems = [
  { label: "Dashboard", to: "/dashboard" },
  { label: "Leads", to: "/leads" },
  { label: "Emails", to: "/emails" },
  { label: "Approvals", to: "/approvals" },
  { label: "Connectors", to: "/settings/connectors" },
  { label: "Audit", to: "/audit" }
];

export function AppLayout() {
  const dispatch = useAppDispatch();
  const sidebarOpen = useAppSelector((state) => state.workflowUi.sidebarOpen);

  return (
    <div className="min-h-screen bg-panel">
      <aside
        className={`fixed inset-y-0 left-0 z-30 w-64 border-r border-line bg-white transition-transform lg:translate-x-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-16 items-center border-b border-line px-5">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-brand">SVK Limited</p>
            <p className="text-base font-semibold text-ink">Mail Workflow</p>
          </div>
        </div>
        <nav className="space-y-1 p-3">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={() => dispatch(setSidebarOpen(false))}
              className={({ isActive }) =>
                `block rounded px-3 py-2 text-sm font-medium ${
                  isActive ? "bg-brand text-white" : "text-slate-700 hover:bg-slate-100 hover:text-ink"
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      </aside>

      {sidebarOpen ? (
        <button
          type="button"
          aria-label="Close navigation"
          className="fixed inset-0 z-20 bg-ink/30 lg:hidden"
          onClick={() => dispatch(setSidebarOpen(false))}
        />
      ) : null}

      <div className="lg:pl-64">
        <header className="sticky top-0 z-10 flex h-16 items-center justify-between border-b border-line bg-white px-4 shadow-soft sm:px-6">
          <button
            type="button"
            className="rounded border border-line px-3 py-2 text-sm font-medium text-ink lg:hidden"
            onClick={() => dispatch(setSidebarOpen(true))}
          >
            Menu
          </button>
          <div className="hidden lg:block">
            <p className="text-sm font-medium text-ink">Provider-Agnostic Email Automation Platform</p>
            <p className="text-xs text-slate-500">Approval dashboard only. Backend workflow APIs own execution.</p>
          </div>
          <div className="flex items-center gap-3">
            <span className="rounded border border-line bg-slate-50 px-3 py-1 text-xs font-medium text-slate-600">
              Mock data
            </span>
            <span className="text-sm font-medium text-ink">Operations</span>
          </div>
        </header>
        <main className="mx-auto max-w-7xl space-y-6 p-4 sm:p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
