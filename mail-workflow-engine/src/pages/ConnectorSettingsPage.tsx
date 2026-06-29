import { getConnectorStatuses } from "../api/workflowClient";
import { PageHeader } from "../components/PageHeader";
import { StatusBadge } from "../components/Badge";
import { EmptyState, ErrorState, LoadingState } from "../components/StateViews";
import { useAsync } from "../hooks/useAsync";
import { formatDateTime } from "../utils/format";

export function ConnectorSettingsPage() {
  const { data, loading, error } = useAsync(getConnectorStatuses);

  if (loading) return <LoadingState label="Loading connector statuses" />;
  if (error || !data) return <ErrorState message={error ?? "Connectors are unavailable."} />;

  return (
    <>
      <PageHeader
        title="Connector settings"
        description="Mailbox provider connector status. Real connection flows will be handled by backend services."
      />
      {/* Provider connector secrets must never be stored in React. */}
      {data.length === 0 ? (
        <EmptyState title="No connectors configured" message="Connector availability will be returned by workflow APIs." />
      ) : (
        <section className="grid gap-4 md:grid-cols-3">
          {data.map((connector) => (
            <article key={connector.id} className="rounded border border-line bg-white p-5 shadow-soft">
              <div className="flex items-start justify-between gap-3">
                <h2 className="text-lg font-semibold text-ink">{connector.name}</h2>
                <StatusBadge status={connector.status} />
              </div>
              <p className="mt-3 text-sm text-slate-600">{connector.description}</p>
              <p className="mt-5 text-xs font-medium uppercase tracking-wide text-slate-500">Last sync</p>
              <p className="mt-1 text-sm text-ink">{connector.lastSync ? formatDateTime(connector.lastSync) : "Not available"}</p>
            </article>
          ))}
        </section>
      )}
    </>
  );
}
