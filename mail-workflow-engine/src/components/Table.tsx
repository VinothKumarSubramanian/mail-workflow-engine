import type { ReactNode } from "react";

interface TableProps {
  columns: string[];
  children: ReactNode;
}

export function Table({ columns, children }: TableProps) {
  return (
    <div className="overflow-hidden rounded border border-line bg-white shadow-soft">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-line text-left text-sm">
          <thead className="bg-slate-50 text-xs font-semibold uppercase tracking-wide text-slate-500">
            <tr>
              {columns.map((column) => (
                <th key={column} scope="col" className="px-4 py-3">
                  {column}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-line">{children}</tbody>
        </table>
      </div>
    </div>
  );
}

export function TableCell({ children, subtle = false }: { children: ReactNode; subtle?: boolean }) {
  return <td className={`px-4 py-3 ${subtle ? "text-slate-600" : "text-ink"}`}>{children}</td>;
}
