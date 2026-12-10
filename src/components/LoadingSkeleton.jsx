import React from 'react';

export default function LoadingSkeleton({ rows = 3, type = 'card' }) {
  if (type === 'list') {
    return (
      <div className="space-y-3" aria-label="Loading content">
        {Array.from({ length: rows }).map((_, i) => (
          <div key={i} className="dw-card p-4 animate-pulse flex items-center gap-4">
            <div className="h-10 w-10 rounded-xl bg-[#E5EDF1]" />
            <div className="flex-1 space-y-2">
              <div className="h-4 w-1/3 rounded bg-[#E5EDF1]" />
              <div className="h-3 w-2/3 rounded bg-[#F5F8FA]" />
            </div>
            <div className="h-6 w-20 rounded-full bg-[#E5EDF1]" />
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4" aria-label="Loading cards">
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="dw-card p-5 animate-pulse space-y-3">
          <div className="flex justify-between">
            <div className="h-4 w-1/2 rounded bg-[#E5EDF1]" />
            <div className="h-5 w-20 rounded-full bg-[#E5EDF1]" />
          </div>
          <div className="h-3 w-3/4 rounded bg-[#F5F8FA]" />
          <div className="h-3 w-2/3 rounded bg-[#F5F8FA]" />
          <div className="pt-2 flex justify-between">
            <div className="h-3 w-24 rounded bg-[#E5EDF1]" />
            <div className="h-3 w-16 rounded bg-[#E5EDF1]" />
          </div>
        </div>
      ))}
    </div>
  );
}
