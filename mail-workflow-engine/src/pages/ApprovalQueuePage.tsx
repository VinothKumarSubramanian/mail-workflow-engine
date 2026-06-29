import { getApprovals } from "../api/workflowClient";
import { PageHeader } from "../components/PageHeader";
import { PriorityBadge, StatusBadge } from "../components/Badge";
import { EmptyState, ErrorState, LoadingState } from "../components/StateViews";
import { Table, TableCell } from "../components/Table";
import { useAsync } from "../hooks/useAsync";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import { setApprovalPriorityFilter, setApprovalStatusFilter } from "../store/workflowUiSlice";
import type { ApprovalStatus, Priority } from "../types/workflow";
import { formatDateTime } from "../utils/format";

const statusOptions: Array<"All" | ApprovalStatus> = ["All", "Waiting", "Edited", "Manual review", "Approved", "Rejected"];
const priorityOptions: Array<"All" | Priority> = ["All", "Urgent", "High", "Medium", "Low"];

export function ApprovalQueuePage() {
  const { data, loading, error } = useAsync(getApprovals);
  const dispatch = useAppDispatch();
  const statusFilter = useAppSelector((state) => state.workflowUi.approvalStatusFilter);
  const priorityFilter = useAppSelector((state) => state.workflowUi.approvalPriorityFilter);

  if (loading) return <LoadingState label="Loading approval queue" />;
  if (error || !data) return <ErrorState message={error ?? "Approvals are unavailable."} />;

  const filtered = data.filter((approval) => {
    const statusMatches = statusFilter === "All" || approval.status === statusFilter;
    const priorityMatches = priorityFilter === "All" || approval.priority === priorityFilter;
    return statusMatches && priorityMatches;
  });

  return (
    <>
      <PageHeader title="Approval queue" description="Suggested replies waiting for human review and decision." />
      <section className="flex flex-wrap gap-3 rounded border border-line bg-white p-4 shadow-soft">
        <label className="text-sm font-medium text-ink">
          Status
          <select
            value={statusFilter}
            onChange={(event) => dispatch(setApprovalStatusFilter(event.target.value))}
            className="ml-2 rounded border border-line px-3 py-2 text-sm"
          >
            {statusOptions.map((status) => <option key={status}>{status}</option>)}
          </select>
        </label>
        <label className="text-sm font-medium text-ink">
          Priority
          <select
            value={priorityFilter}
            onChange={(event) => dispatch(setApprovalPriorityFilter(event.target.value))}
            className="ml-2 rounded border border-line px-3 py-2 text-sm"
          >
            {priorityOptions.map((priority) => <option key={priority}>{priority}</option>)}
          </select>
        </label>
      </section>
      {filtered.length === 0 ? (
        <EmptyState title="No approvals match" message="Adjust filters to view other suggested replies." />
      ) : (
        <Table columns={["Lead", "Subject", "Status", "Priority", "Updated", "Suggested reply"]}>
          {filtered.map((approval) => (
            <tr key={approval.id}>
              <TableCell>{approval.leadName}</TableCell>
              <TableCell>{approval.subject}</TableCell>
              <TableCell><StatusBadge status={approval.status} /></TableCell>
              <TableCell><PriorityBadge priority={approval.priority} /></TableCell>
              <TableCell subtle>{formatDateTime(approval.updatedAt)}</TableCell>
              <TableCell subtle>{approval.suggestedReply.slice(0, 120)}...</TableCell>
            </tr>
          ))}
        </Table>
      )}
    </>
  );
}
