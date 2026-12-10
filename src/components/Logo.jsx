import React from 'react';

export default function Logo({ light = false, size = 'md', showTagline = false }) {
  const iconSize = size === 'sm' ? 'h-8 w-8' : size === 'lg' ? 'h-11 w-11' : 'h-9 w-9';
  const textSize = size === 'sm' ? 'text-lg' : size === 'lg' ? 'text-2xl' : 'text-xl';

  return (
    <div className="inline-flex items-center gap-2.5 select-none">
      <div
        className={`${iconSize} rounded-xl flex items-center justify-center shadow-sm ${
          light ? 'bg-white/10 border border-white/20' : 'bg-[#142D4E]'
        }`}
      >
        <svg
          viewBox="0 0 36 36"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-6 h-6"
          aria-hidden="true"
        >
          <path
            d="M18 4L6.5 8.8V16.8C6.5 24.1 11.4 30.6 18 32.5C24.6 30.6 29.5 24.1 29.5 16.8V8.8L18 4Z"
            stroke="#13A89E"
            strokeWidth="2.2"
            fill="rgba(19,168,158,0.14)"
          />
          <path
            d="M10.5 18.5H14L16 14.5L19.5 22L22 17.5H25.5"
            stroke="#E7F7F4"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
      <div className="flex flex-col leading-tight">
        <span
          className={`${textSize} font-bold tracking-tight ${
            light ? 'text-white' : 'text-[#142D4E]'
          }`}
        >
          Dose<span className="text-[#13A89E]">Wave</span>
        </span>
        {showTagline && (
          <span
            className={`text-[11px] font-medium ${
              light ? 'text-white/75' : 'text-[#718096]'
            }`}
          >
            Medication Clarity. Smarter Safety.
          </span>
        )}
      </div>
    </div>
  );
}
