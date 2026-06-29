import { getDashboardMetrics } from "../api/workflowClient";
import { PageHeader } from "../components/PageHeader";
import { ErrorState, LoadingState } from "../components/StateViews";
import { useAsync } from "../hooks/useAsync";

export function DashboardPage() {
  const { data, loading, error } = useAsync(getDashboardMetrics);

  if (loading) return <LoadingState label="Loading dashboard metrics" />;
  if (error || !data) return <ErrorState message={error ?? "Metrics are unavailable."} />;

  const cards = [
    { label: "New emails", value: data.newEmails },
    { label: "Pending AI review", value: data.pendingAiReview },
    { label: "Pending approvals", value: data.pendingApprovals },
    { label: "Approved replies", value: data.approvedReplies },
    { label: "Failed automations", value: data.failedAutomations }
  ];

  return (
    <>
      <PageHeader
        title="Dashboard"
        description="Operational overview for inbound email automation and human approval flow."
      />
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
        {cards.map((card) => (
          <article key={card.label} className="rounded border border-line bg-white p-5 shadow-soft">
            <p className="text-sm font-medium text-slate-600">{card.label}</p>
            <p className="mt-3 text-3xl font-semibold text-ink">{card.value}</p>
          </article>
        ))}
      </section>
      <section className="rounded border border-line bg-white p-5 shadow-soft">
        <h2 className="text-base font-semibold text-ink">Workflow boundary</h2>
        <p className="mt-2 max-w-3xl text-sm text-slate-600">
          This React dashboard only reads approval workflow data and sends human decisions to backend workflow APIs.
          Mailbox ingestion, provider connectors, AI execution, Supabase writes, audit enforcement, and outbound sending
          remain backend responsibilities.
        </p>
      </section>
    </>
  );
}
