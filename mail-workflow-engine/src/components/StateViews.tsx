export function LoadingState({ label = "Loading workflow data" }: { label?: string }) {
  return (
    <div className="rounded border border-line bg-white p-6 text-sm text-slate-600 shadow-soft">
      {label}...
    </div>
  );
}

export function EmptyState({ title, message }: { title: string; message: string }) {
  return (
    <div className="rounded border border-dashed border-line bg-white p-8 text-center shadow-soft">
      <h2 className="text-sm font-semibold text-ink">{title}</h2>
      <p className="mt-2 text-sm text-slate-600">{message}</p>
    </div>
  );
}

export function ErrorState({ message }: { message: string }) {
  return (
    <div className="rounded border border-rose-200 bg-rose-50 p-5 text-sm text-rose-700">
      {message}
    </div>
  );
}
