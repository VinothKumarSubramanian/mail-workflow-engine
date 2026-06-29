import { Link } from "react-router-dom";
import { getEmails } from "../api/workflowClient";
import { PageHeader } from "../components/PageHeader";
import { PriorityBadge, StatusBadge } from "../components/Badge";
import { EmptyState, ErrorState, LoadingState } from "../components/StateViews";
import { Table, TableCell } from "../components/Table";
import { useAsync } from "../hooks/useAsync";
import { formatDateTime } from "../utils/format";

export function EmailsPage() {
  const { data, loading, error } = useAsync(getEmails);

  if (loading) return <LoadingState label="Loading emails" />;
  if (error || !data) return <ErrorState message={error ?? "Emails are unavailable."} />;

  return (
    <>
      <PageHeader title="Emails" description="Inbox processing queue from backend mailbox connectors." />
      {data.length === 0 ? (
        <EmptyState title="No emails in queue" message="Processed mailbox messages will appear here." />
      ) : (
        <Table columns={["Sender", "Subject", "Provider", "Received date", "Processing status", "Linked lead", "Priority", ""]}>
          {data.map((email) => (
            <tr key={email.id}>
              <TableCell>
                <div className="font-medium">{email.senderName}</div>
                <div className="text-xs text-slate-500">{email.senderEmail}</div>
              </TableCell>
              <TableCell>{email.subject}</TableCell>
              <TableCell subtle>{email.provider}</TableCell>
              <TableCell subtle>{formatDateTime(email.receivedDate)}</TableCell>
              <TableCell><StatusBadge status={email.processingStatus} /></TableCell>
              <TableCell>{email.linkedLead}</TableCell>
              <TableCell><PriorityBadge priority={email.priority} /></TableCell>
              <TableCell>
                <Link className="rounded border border-line px-3 py-1 text-sm font-medium text-brand hover:bg-slate-50" to={`/emails/${email.id}`}>
                  View
                </Link>
              </TableCell>
            </tr>
          ))}
        </Table>
      )}
    </>
  );
}
