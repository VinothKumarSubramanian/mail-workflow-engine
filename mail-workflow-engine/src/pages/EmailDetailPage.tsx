import { useCallback, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { approveDraft, getEmailById, rejectDraft, updateDraft } from "../api/workflowClient";
import { PageHeader } from "../components/PageHeader";
import { PriorityBadge, StatusBadge } from "../components/Badge";
import { EmptyState, ErrorState, LoadingState } from "../components/StateViews";
import { useAsync } from "../hooks/useAsync";
import { formatDateTime } from "../utils/format";

export function EmailDetailPage() {
  const { id } = useParams<{ id: string }>();
  const loader = useCallback(() => (id ? getEmailById(id) : Promise.resolve(undefined)), [id]);
  const { data, loading, error } = useAsync(loader);
  const [draft, setDraft] = useState("");
  const [actionMessage, setActionMessage] = useState<string | null>(null);

  if (loading) return <LoadingState label="Loading email detail" />;
  if (error) return <ErrorState message={error} />;
  if (!data) return <EmptyState title="Email not found" message="The selected email is not available in mock data." />;

  const email = data;
  const suggestedReply = draft || email.ai.suggestedReply;

  async function handleApprove() {
    await approveDraft(email.id);
    setActionMessage("Draft approval captured in mock workflow state.");
  }

  async function handleReject() {
    await rejectDraft(email.id);
    setActionMessage("Draft rejection captured in mock workflow state.");
  }

  async function handleUpdate() {
    const result = await updateDraft(email.id, suggestedReply);
    setDraft(result.content);
    setActionMessage("Edited draft saved to mock workflow state.");
  }

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <PageHeader title={email.subject} description="Review original message, AI interpretation, and suggested response." />
        <Link className="rounded border border-line px-3 py-2 text-sm font-medium text-brand hover:bg-white" to="/emails">
          Back to emails
        </Link>
      </div>

      {actionMessage ? <div className="rounded border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-700">{actionMessage}</div> : null}

      <section className="grid gap-5 xl:grid-cols-[1.1fr_0.9fr]">
        <article className="rounded border border-line bg-white p-5 shadow-soft">
          <h2 className="text-base font-semibold text-ink">Original email content</h2>
          <div className="mt-4 grid gap-3 text-sm sm:grid-cols-2">
            <p><span className="font-medium text-ink">Sender:</span> {email.senderName}</p>
            <p><span className="font-medium text-ink">Company:</span> {email.senderCompany}</p>
            <p><span className="font-medium text-ink">Email:</span> {email.senderEmail}</p>
            <p><span className="font-medium text-ink">Received:</span> {formatDateTime(email.receivedDate)}</p>
            <p><span className="font-medium text-ink">Provider:</span> {email.provider}</p>
            <p><span className="font-medium text-ink">Status:</span> <StatusBadge status={email.processingStatus} /></p>
          </div>
          <pre className="mt-5 whitespace-pre-wrap rounded border border-line bg-slate-50 p-4 text-sm leading-6 text-slate-700">
            {email.content}
          </pre>
          <div className="mt-5">
            <h3 className="text-sm font-semibold text-ink">Attachments</h3>
            {email.attachments.length === 0 ? (
              <p className="mt-2 text-sm text-slate-500">No attachments detected.</p>
            ) : (
              <ul className="mt-2 space-y-2">
                {email.attachments.map((attachment) => (
                  <li key={attachment.id} className="rounded border border-line bg-slate-50 px-3 py-2 text-sm text-slate-700">
                    {attachment.name} · {attachment.type} · {attachment.size}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </article>

        <article className="rounded border border-line bg-white p-5 shadow-soft">
          <h2 className="text-base font-semibold text-ink">AI review</h2>
          <div className="mt-4 space-y-4 text-sm">
            <div>
              <p className="font-medium text-ink">AI summary</p>
              <p className="mt-1 text-slate-600">{email.ai.summary}</p>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <p><span className="font-medium text-ink">Category:</span> {email.ai.category}</p>
              <p><span className="font-medium text-ink">Priority:</span> <PriorityBadge priority={email.ai.priority} /></p>
            </div>
            <div>
              <label htmlFor="suggested-reply" className="font-medium text-ink">
                Suggested reply
              </label>
              <textarea
                id="suggested-reply"
                value={suggestedReply}
                onChange={(event) => setDraft(event.target.value)}
                rows={12}
                className="mt-2 w-full rounded border border-line px-3 py-2 text-sm leading-6 text-ink"
              />
            </div>
          </div>
          {/* Future approval permissions must be checked server-side before any send action is allowed. */}
          <div className="mt-5 grid gap-2 sm:grid-cols-2">
            <button type="button" onClick={handleApprove} className="rounded bg-brand px-3 py-2 text-sm font-semibold text-white">
              Approve draft
            </button>
            <button type="button" onClick={handleUpdate} className="rounded border border-line px-3 py-2 text-sm font-semibold text-ink">
              Edit draft
            </button>
            <button type="button" onClick={handleReject} className="rounded border border-rose-200 px-3 py-2 text-sm font-semibold text-rose-700">
              Reject
            </button>
            <button type="button" onClick={() => setActionMessage("Manual review flag captured in mock workflow state.")} className="rounded border border-amber-200 px-3 py-2 text-sm font-semibold text-amber-700">
              Mark as needs manual review
            </button>
          </div>
        </article>
      </section>
    </>
  );
}
