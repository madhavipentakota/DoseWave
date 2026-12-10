import React from 'react';
import { Inbox } from 'lucide-react';

export default function EmptyState({
  icon: Icon = Inbox,
  title = 'No records match your filter',
  description = 'Try clearing your search or adjusting filter selections.',
  actionLabel,
  onAction,
}) {
  return (
    <div className="dw-card p-10 text-center flex flex-col items-center justify-center">
      <div className="h-12 w-12 rounded-2xl bg-[#E7F7F4] text-[#087F78] flex items-center justify-center mb-3">
        <Icon className="w-6 h-6" aria-hidden="true" />
      </div>
      <h3 className="text-base font-bold text-[#142D4E]">{title}</h3>
      <p className="text-sm text-[#718096] max-w-md mt-1">{description}</p>
      {actionLabel && onAction && (
        <button
          type="button"
          onClick={onAction}
          className="mt-4 px-4 py-2 rounded-xl bg-[#13A89E] hover:bg-[#087F78] text-white text-sm font-semibold transition-colors"
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
}
