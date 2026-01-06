import React from 'react';
import { cn } from '@/lib/utils';
interface ComparisonTableProps {
  specs?: Record<string, string>;
  title?: string;
  className?: string;
}
export function ComparisonTable({ specs, title = "Key Specifications", className }: ComparisonTableProps) {
  // Defensive check: if no specs are provided or the object is empty, don't render anything
  if (!specs || Object.keys(specs).length === 0) {
    return null;
  }
  return (
    <div className={cn("overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm", className)}>
      <div className="bg-slate-900 px-6 py-4">
        <h3 className="text-sm font-bold uppercase tracking-wider text-white">{title}</h3>
      </div>
      <div className="divide-y divide-slate-100">
        {Object.entries(specs).map(([key, value], index) => (
          <div
            key={key}
            className={cn(
              "grid grid-cols-1 sm:grid-cols-3 px-6 py-4 gap-2 sm:gap-4 items-center",
              index % 2 === 0 ? "bg-white" : "bg-slate-50/50"
            )}
          >
            <span className="text-sm font-bold text-slate-900 sm:col-span-1 break-words">{key}</span>
            <span className="text-sm text-slate-600 sm:col-span-2 break-words">{value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}