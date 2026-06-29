import {
  aiActions,
  approvals,
  auditLogs,
  connectors,
  dashboardMetrics,
  emails,
  leads
} from "../data/mockWorkflowData";
import type {
  Approval,
  AuditLog,
  Connector,
  DashboardMetrics,
  EmailDetail,
  EmailMessage,
  Lead
} from "../types/workflow";

const apiBaseUrl = import.meta.env.VITE_WORKFLOW_API_BASE_URL;
const mockLatencyMs = 180;

const delay = async <T>(data: T): Promise<T> =>
  new Promise((resolve) => {
    window.setTimeout(() => resolve(data), mockLatencyMs);
  });

// Future API token handling belongs in this client boundary. Tokens should be short-lived,
// user-scoped, and never include provider connector secrets or Supabase service_role keys.
const endpoint = (path: string): string => `${apiBaseUrl ?? ""}${path}`;

export async function getDashboardMetrics(): Promise<DashboardMetrics> {
  void endpoint("/dashboard/metrics");
  return delay(dashboardMetrics);
}

export async function getLeads(): Promise<Lead[]> {
  void endpoint("/leads");
  return delay(leads);
}

export async function getEmails(): Promise<EmailMessage[]> {
  void endpoint("/emails");
  return delay(emails);
}

export async function getEmailById(id: string): Promise<EmailDetail | undefined> {
  void endpoint(`/emails/${id}`);
  const email = emails.find((message) => message.id === id);
  const ai = aiActions.find((action) => action.emailId === id);

  if (!email || !ai) {
    return delay(undefined);
  }

  return delay({ ...email, ai });
}

export async function getApprovals(): Promise<Approval[]> {
  void endpoint("/approvals");
  return delay(approvals);
}

// Future approval permissions and audit logging should be enforced by backend workflow APIs.
export async function approveDraft(id: string): Promise<{ id: string; status: "Approved" }> {
  void endpoint(`/approvals/${id}/approve`);
  return delay({ id, status: "Approved" });
}

export async function rejectDraft(id: string): Promise<{ id: string; status: "Rejected" }> {
  void endpoint(`/approvals/${id}/reject`);
  return delay({ id, status: "Rejected" });
}

export async function updateDraft(id: string, content: string): Promise<{ id: string; content: string }> {
  void endpoint(`/approvals/${id}/draft`);
  return delay({ id, content });
}

export async function getAuditLogs(): Promise<AuditLog[]> {
  void endpoint("/audit");
  return delay(auditLogs);
}

// Provider connector secrets must never be stored in React. Connection setup should redirect
// through backend-owned OAuth or credential vault flows.
export async function getConnectorStatuses(): Promise<Connector[]> {
  void endpoint("/settings/connectors");
  return delay(connectors);
}
