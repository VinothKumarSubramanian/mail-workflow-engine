export type EmailProvider = "Outlook" | "Gmail" | "IMAP";
export type ProcessingStatus = "Queued" | "Classified" | "Draft ready" | "Approved" | "Failed" | "Manual review";
export type Priority = "Low" | "Medium" | "High" | "Urgent";
export type LeadStatus = "New" | "Contacted" | "Qualified" | "Proposal" | "Won" | "Lost";
export type ApprovalStatus = "Waiting" | "Approved" | "Rejected" | "Edited" | "Manual review";
export type ConnectorStatus = "Connected" | "Not connected" | "Coming soon";

export interface DashboardMetrics {
  newEmails: number;
  pendingAiReview: number;
  pendingApprovals: number;
  approvedReplies: number;
  failedAutomations: number;
}

export interface Lead {
  id: string;
  name: string;
  email: string;
  company: string;
  source: string;
  status: LeadStatus;
  createdDate: string;
  lastContact: string;
  priority: Priority;
}

export interface Attachment {
  id: string;
  name: string;
  type: string;
  size: string;
}

export interface EmailMessage {
  id: string;
  senderName: string;
  senderEmail: string;
  senderCompany: string;
  subject: string;
  provider: EmailProvider;
  receivedDate: string;
  processingStatus: ProcessingStatus;
  linkedLead: string;
  priority: Priority;
  content: string;
  attachments: Attachment[];
}

export interface AiAction {
  emailId: string;
  summary: string;
  category: string;
  priority: Priority;
  suggestedReply: string;
}

export interface Approval {
  id: string;
  emailId: string;
  leadName: string;
  subject: string;
  suggestedReply: string;
  status: ApprovalStatus;
  priority: Priority;
  updatedAt: string;
}

export interface AuditLog {
  id: string;
  timestamp: string;
  action: string;
  actor: string;
  entity: string;
  status: "Success" | "Failed" | "Pending";
  details: string;
}

export interface Connector {
  id: string;
  name: "Outlook" | "Gmail" | "IMAP/SMTP";
  status: ConnectorStatus;
  lastSync?: string;
  description: string;
}

export interface EmailDetail extends EmailMessage {
  ai: AiAction;
}
