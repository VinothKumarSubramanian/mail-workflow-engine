import { getLeads } from "../api/workflowClient";
import { PageHeader } from "../components/PageHeader";
import { PriorityBadge, StatusBadge } from "../components/Badge";
import { EmptyState, ErrorState, LoadingState } from "../components/StateViews";
import { Table, TableCell } from "../components/Table";
import { useAsync } from "../hooks/useAsync";
import { formatDate } from "../utils/format";

export function LeadsPage() {
  const { data, loading, error } = useAsync(getLeads);

  if (loading) return <LoadingState label="Loading leads" />;
  if (error || !data) return <ErrorState message={error ?? "Leads are unavailable."} />;

  return (
    <>
      <PageHeader title="Leads" description="Lead tracking records linked to processed inbound messages." />
      {data.length === 0 ? (
        <EmptyState title="No leads yet" message="Leads will appear after the workflow service links messages." />
      ) : (
        <Table columns={["Lead name", "Email", "Company", "Source", "Status", "Created date", "Last contact", "Priority"]}>
          {data.map((lead) => (
            <tr key={lead.id}>
              <TableCell>{lead.name}</TableCell>
              <TableCell subtle>{lead.email}</TableCell>
              <TableCell>{lead.company}</TableCell>
              <TableCell subtle>{lead.source}</TableCell>
              <TableCell><StatusBadge status={lead.status} /></TableCell>
              <TableCell subtle>{formatDate(lead.createdDate)}</TableCell>
              <TableCell subtle>{formatDate(lead.lastContact)}</TableCell>
              <TableCell><PriorityBadge priority={lead.priority} /></TableCell>
            </tr>
          ))}
        </Table>
      )}
    </>
  );
}
