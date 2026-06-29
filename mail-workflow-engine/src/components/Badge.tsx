import type { ReactNode } from "react";
import type { ApprovalStatus, ConnectorStatus, Priority, ProcessingStatus } from "../types/workflow";

type BadgeTone = "neutral" | "good" | "warning" | "danger" | "info";

const toneClasses: Record<BadgeTone, string> = {
  neutral: "border-slate-200 bg-slate-50 text-slate-700",
  good: "border-emerald-200 bg-emerald-50 text-emerald-700",
  warning: "border-amber-200 bg-amber-50 text-amber-700",
  danger: "border-rose-200 bg-rose-50 text-rose-700",
  info: "border-cyan-200 bg-cyan-50 text-cyan-700"
};

interface BadgeProps {
  children: ReactNode;
  tone?: BadgeTone;
}

export function Badge({ children, tone = "neutral" }: BadgeProps) {
  return (
    <span className={`inline-flex whitespace-nowrap rounded border px-2 py-1 text-xs font-medium ${toneClasses[tone]}`}>
      {children}
    </span>
  );
}

export function PriorityBadge({ priority }: { priority: Priority }) {
  const tone: Record<Priority, BadgeTone> = {
    Low: "neutral",
    Medium: "info",
    High: "warning",
    Urgent: "danger"
  };

  return <Badge tone={tone[priority]}>{priority}</Badge>;
}

export function StatusBadge({ status }: { status: ProcessingStatus | ApprovalStatus | ConnectorStatus | string }) {
  const tone = status.includes("Failed") || status === "Rejected"
    ? "danger"
    : status.includes("Approved") || status === "Connected"
      ? "good"
      : status.includes("Manual") || status.includes("Waiting") || status.includes("Queued")
        ? "warning"
        : status.includes("Coming") || status.includes("Not connected")
          ? "neutral"
          : "info";

  return <Badge tone={tone}>{status}</Badge>;
}
