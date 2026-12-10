import React from 'react';

export default function ChartCard({ title, subtitle, badge, action, children }) {
  return (
    <div className="dw-card p-5 flex flex-col">
      <div className="flex flex-wrap items-start justify-between gap-2 mb-4">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="text-base font-bold text-[#142D4E]">{title}</h3>
            {badge && (
              <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-[#E7F7F4] text-[#087F78] border border-[#13A89E]/20">
                {badge}
              </span>
            )}
          </div>
          {subtitle && <p className="text-xs text-[#718096] mt-0.5">{subtitle}</p>}
        </div>
        {action && <div>{action}</div>}
      </div>
      <div className="flex-1 min-h-[220px]">{children}</div>
    </div>
  );
}
