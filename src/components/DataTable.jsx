import React from 'react';

export default function DataTable({ columns, rows, onRowClick, emptyText = 'No entries available.' }) {
  return (
    <div className="dw-card overflow-hidden">
      <div className="overflow-x-auto dw-scrollbar">
        <table className="w-full text-left border-collapse min-w-[640px]">
          <thead>
            <tr className="bg-[#F5F8FA] border-b border-[#E5EDF1]">
              {columns.map((col) => (
                <th
                  key={col.key}
                  className="py-3 px-4 text-[11px] font-semibold uppercase tracking-wider text-[#718096]"
                >
                  {col.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E5EDF1] text-sm">
            {rows.length === 0 ? (
              <tr>
                <td colSpan={columns.length} className="py-8 px-4 text-center text-[#718096]">
                  {emptyText}
                </td>
              </tr>
            ) : (
              rows.map((row, idx) => (
                <tr
                  key={row.id || idx}
                  onClick={onRowClick ? () => onRowClick(row) : undefined}
                  className={`transition-colors ${
                    onRowClick ? 'cursor-pointer hover:bg-[#F5F8FA]/80' : ''
                  }`}
                >
                  {columns.map((col) => (
                    <td key={col.key} className="py-3.5 px-4 text-[#182B3A] align-middle">
                      {col.render ? col.render(row) : row[col.key]}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
