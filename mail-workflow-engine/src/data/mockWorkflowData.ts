import type {
  AiAction,
  Approval,
  AuditLog,
  Connector,
  DashboardMetrics,
  EmailMessage,
  Lead
} from "../types/workflow";

export const dashboardMetrics: DashboardMetrics = {
  newEmails: 18,
  pendingAiReview: 7,
  pendingApprovals: 11,
  approvedReplies: 34,
  failedAutomations: 2
};

export const leads: Lead[] = [
  {
    id: "lead-001",
    name: "Amara Hughes",
    email: "amara.hughes@northstarlogistics.example",
    company: "Northstar Logistics",
    source: "Website enquiry",
    status: "Qualified",
    createdDate: "2026-05-18",
    lastContact: "2026-05-24",
    priority: "High"
  },
  {
    id: "lead-002",
    name: "Daniel Price",
    email: "daniel.price@cobaltfinance.example",
    company: "Cobalt Finance",
    source: "Referral",
    status: "Proposal",
    createdDate: "2026-05-16",
    lastContact: "2026-05-23",
    priority: "Urgent"
  },
  {
    id: "lead-003",
    name: "Maya Shah",
    email: "maya.shah@greenfieldcare.example",
    company: "Greenfield Care",
    source: "LinkedIn",
    status: "Contacted",
    createdDate: "2026-05-12",
    lastContact: "2026-05-22",
    priority: "Medium"
  },
  {
    id: "lead-004",
    name: "Oliver Reed",
    email: "oliver.reed@atlasretail.example",
    company: "Atlas Retail",
    source: "Inbound email",
    status: "New",
    createdDate: "2026-05-24",
    lastContact: "2026-05-24",
    priority: "Low"
  }
];

export const emails: EmailMessage[] = [
  {
    id: "email-001",
    senderName: "Amara Hughes",
    senderEmail: "amara.hughes@northstarlogistics.example",
    senderCompany: "Northstar Logistics",
    subject: "Request for automation workflow proposal",
    provider: "Outlook",
    receivedDate: "2026-05-24T09:15:00Z",
    processingStatus: "Draft ready",
    linkedLead: "Amara Hughes",
    priority: "High",
    content:
      "Hello SVK Limited,\n\nWe are reviewing providers for automating operational inboxes across our logistics teams. Could you share your approach, estimated timeline, and the approval controls available before replies are sent?\n\nRegards,\nAmara",
    attachments: [{ id: "att-001", name: "workflow-requirements.pdf", type: "PDF", size: "240 KB" }]
  },
  {
    id: "email-002",
    senderName: "Daniel Price",
    senderEmail: "daniel.price@cobaltfinance.example",
    senderCompany: "Cobalt Finance",
    subject: "Urgent: compliance review before pilot",
    provider: "Gmail",
    receivedDate: "2026-05-24T08:05:00Z",
    processingStatus: "Manual review",
    linkedLead: "Daniel Price",
    priority: "Urgent",
    content:
      "Hi,\n\nBefore we can approve a pilot, our compliance team needs confirmation that connector secrets, customer data, and approval records are handled outside the client application.\n\nThanks,\nDaniel",
    attachments: []
  },
  {
    id: "email-003",
    senderName: "Maya Shah",
    senderEmail: "maya.shah@greenfieldcare.example",
    senderCompany: "Greenfield Care",
    subject: "Follow-up on inbox triage demo",
    provider: "IMAP",
    receivedDate: "2026-05-23T16:42:00Z",
    processingStatus: "Classified",
    linkedLead: "Maya Shah",
    priority: "Medium",
    content:
      "Good afternoon,\n\nThank you for the demo. Please send a short summary of what would be included in phase one and how human approvals are tracked.\n\nMaya",
    attachments: []
  },
  {
    id: "email-004",
    senderName: "Oliver Reed",
    senderEmail: "oliver.reed@atlasretail.example",
    senderCompany: "Atlas Retail",
    subject: "Pricing question",
    provider: "Outlook",
    receivedDate: "2026-05-24T11:08:00Z",
    processingStatus: "Queued",
    linkedLead: "Oliver Reed",
    priority: "Low",
    content: "Could you send indicative pricing for processing a shared retail customer service inbox?",
    attachments: []
  }
];

export const aiActions: AiAction[] = [
  {
    emailId: "email-001",
    summary:
      "Lead wants a proposal for operational inbox automation, with emphasis on timeline and approval controls.",
    category: "Proposal request",
    priority: "High",
    suggestedReply:
      "Hello Amara,\n\nThank you for outlining the requirement. We can support a provider-agnostic inbox automation workflow with AI-assisted classification, draft generation, and a human approval step before any reply is sent.\n\nFor a first phase, we would usually confirm mailbox sources, approval roles, audit requirements, and reporting needs before proposing a pilot timeline. I can share a short proposal covering the architecture, implementation stages, and controls.\n\nKind regards,\nSVK Limited"
  },
  {
    emailId: "email-002",
    summary:
      "Lead is asking for compliance confirmation around secrets, customer data, and audit records before a pilot.",
    category: "Compliance review",
    priority: "Urgent",
    suggestedReply:
      "Hi Daniel,\n\nThanks for flagging the compliance review. The dashboard is designed to call backend workflow APIs only. Provider secrets, approval records, and system data should be managed by backend services and the system of record, not by the React client.\n\nWe can provide a concise technical note for your compliance team.\n\nKind regards,\nSVK Limited"
  },
  {
    emailId: "email-003",
    summary:
      "Lead requested a concise phase-one summary and information about approval tracking after a demo.",
    category: "Demo follow-up",
    priority: "Medium",
    suggestedReply:
      "Good afternoon Maya,\n\nPhase one would typically include mailbox ingestion, lead matching, AI classification, draft reply creation, and a human approval queue with audit history for each action.\n\nI will send a short written summary for your team to review.\n\nKind regards,\nSVK Limited"
  },
  {
    emailId: "email-004",
    summary: "New lead is asking for indicative pricing for a shared inbox automation use case.",
    category: "Pricing enquiry",
    priority: "Low",
    suggestedReply:
      "Hello Oliver,\n\nThanks for getting in touch. Indicative pricing depends on mailbox volume, provider setup, approval workflow requirements, and reporting needs. We can provide a range once we understand your monthly email volume and desired response process.\n\nKind regards,\nSVK Limited"
  }
];

export const approvals: Approval[] = [
  {
    id: "approval-001",
    emailId: "email-001",
    leadName: "Amara Hughes",
    subject: "Request for automation workflow proposal",
    suggestedReply: aiActions[0].suggestedReply,
    status: "Waiting",
    priority: "High",
    updatedAt: "2026-05-24T09:27:00Z"
  },
  {
    id: "approval-002",
    emailId: "email-002",
    leadName: "Daniel Price",
    subject: "Urgent: compliance review before pilot",
    suggestedReply: aiActions[1].suggestedReply,
    status: "Manual review",
    priority: "Urgent",
    updatedAt: "2026-05-24T08:18:00Z"
  },
  {
    id: "approval-003",
    emailId: "email-003",
    leadName: "Maya Shah",
    subject: "Follow-up on inbox triage demo",
    suggestedReply: aiActions[2].suggestedReply,
    status: "Edited",
    priority: "Medium",
    updatedAt: "2026-05-23T17:03:00Z"
  }
];

export const auditLogs: AuditLog[] = [
  {
    id: "audit-001",
    timestamp: "2026-05-24T09:27:00Z",
    action: "Draft generated",
    actor: "Workflow service",
    entity: "email-001",
    status: "Success",
    details: "AI summary and draft reply created for review."
  },
  {
    id: "audit-002",
    timestamp: "2026-05-24T08:18:00Z",
    action: "Manual review flagged",
    actor: "Workflow policy",
    entity: "email-002",
    status: "Pending",
    details: "Compliance-sensitive content requires human review."
  },
  {
    id: "audit-003",
    timestamp: "2026-05-23T17:03:00Z",
    action: "Draft edited",
    actor: "Operations user",
    entity: "approval-003",
    status: "Success",
    details: "Suggested reply revised before approval."
  },
  {
    id: "audit-004",
    timestamp: "2026-05-23T11:41:00Z",
    action: "Connector sync",
    actor: "Outlook connector",
    entity: "connector-outlook",
    status: "Success",
    details: "Mailbox sync completed."
  }
];

export const connectors: Connector[] = [
  {
    id: "connector-outlook",
    name: "Outlook",
    status: "Connected",
    lastSync: "2026-05-24T11:10:00Z",
    description: "Microsoft mailbox ingestion through backend connector APIs."
  },
  {
    id: "connector-gmail",
    name: "Gmail",
    status: "Not connected",
    description: "Google mailbox ingestion planned through backend connector APIs."
  },
  {
    id: "connector-imap",
    name: "IMAP/SMTP",
    status: "Coming soon",
    description: "Generic mailbox ingestion and sending through backend connector APIs."
  }
];
