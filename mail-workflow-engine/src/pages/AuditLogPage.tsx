import { getAuditLogs } from "../api/workflowClient";
import { PageHeader } from "../components/PageHeader";
import { StatusBadge } from "../components/Badge";
import { EmptyState, ErrorState, LoadingState } from "../components/StateViews";
import { Table, TableCell } from "../components/Table";
import { useAsync } from "../hooks/useAsync";
import { formatDateTime } from "../utils/format";

export function AuditLogPage() {
  const { data, loading, error } = useAsync(getAuditLogs);

  if (loading) return <LoadingState label="Loading audit logs" />;
  if (error || !data) return <ErrorState message={error ?? "Audit logs are unavailable."} />;

  return (
    <>
      <PageHeader title="Audit log" description="Mock audit trail for workflow decisions, connector events, and review actions." />
      {/* Future audit logging must be immutable and written by backend workflow services. */}
      {data.length === 0 ? (
        <EmptyState title="No audit events" message="Workflow events will appear here after backend integration." />
      ) : (
        <Table columns={["Timestamp", "Action", "Actor", "Entity", "Status", "Details"]}>
          {data.map((log) => (
            <tr key={log.id}>
              <TableCell subtle>{formatDateTime(log.timestamp)}</TableCell>
              <TableCell>{log.action}</TableCell>
              <TableCell subtle>{log.actor}</TableCell>
              <TableCell>{log.entity}</TableCell>
              <TableCell><StatusBadge status={log.status} /></TableCell>
              <TableCell subtle>{log.details}</TableCell>
            </tr>
          ))}
        </Table>
      )}
    </>
  );
}
