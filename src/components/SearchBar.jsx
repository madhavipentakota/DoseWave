import React from 'react';
import { Search, X } from 'lucide-react';

export default function SearchBar({
  value,
  onChange,
  placeholder = 'Search...',
  className = '',
  ariaLabel = 'Search',
}) {
  return (
    <div className={`relative flex items-center ${className}`}>
      <Search
        className="w-4 h-4 text-[#718096] absolute left-3.5 pointer-events-none"
        aria-hidden="true"
      />
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-label={ariaLabel}
        className="w-full pl-10 pr-9 py-2.5 text-sm bg-white border border-[#E5EDF1] rounded-xl text-[#182B3A] placeholder:text-[#718096] focus:outline-none focus:border-[#13A89E] focus:ring-2 focus:ring-[#13A89E]/15 transition-colors"
      />
      {value && (
        <button
          type="button"
          onClick={() => onChange('')}
          aria-label="Clear search"
          className="absolute right-2.5 p-1 rounded-md text-[#718096] hover:text-[#182B3A] hover:bg-[#F5F8FA]"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      )}
    </div>
  );
}
