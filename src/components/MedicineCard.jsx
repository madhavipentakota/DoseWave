import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Pill, CalendarClock, FileText, ChevronRight, Info } from 'lucide-react';
import VerificationBadge from './VerificationBadge';

export default function MedicineCard({ medicine, onSelect, view = 'grid' }) {
  const shouldReduceMotion = useReducedMotion();

  if (view === 'list') {
    return (
      <motion.button
        type="button"
        onClick={() => onSelect(medicine)}
        whileHover={shouldReduceMotion ? undefined : { x: 2 }}
        className="w-full text-left dw-card p-4 hover:shadow-card-hover transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4"
      >
        <div className="flex items-start sm:items-center gap-3.5 min-w-0">
          <div className="h-10 w-10 rounded-xl bg-[#E7F7F4] text-[#087F78] flex items-center justify-center shrink-0">
            <Pill className="w-5 h-5" aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-sm font-bold text-[#142D4E] truncate">{medicine.name}</h3>
              <span className="text-xs font-medium text-[#203F61] bg-[#F5F8FA] border border-[#E5EDF1] px-2 py-0.5 rounded-md">
                {medicine.strength} • {medicine.formulation}
              </span>
              {!medicine.active && (
                <span className="text-[11px] font-medium px-2 py-0.5 rounded-md bg-[#718096]/10 text-[#718096]">
                  Inactive
                </span>
              )}
            </div>
            <p className="text-xs text-[#718096] mt-1 truncate">
              {medicine.dosageInstructions
                ? medicine.dosageInstructions
                : 'Dosage instructions pending verified prescription'}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap sm:flex-nowrap items-center gap-3 shrink-0">
          <div className="text-right hidden md:block">
            <p className="text-[11px] text-[#718096]">Source: {medicine.source}</p>
            <p className="text-[11px] text-[#718096]">Updated {medicine.lastUpdated}</p>
          </div>
          <VerificationBadge status={medicine.verificationStatus} size="sm" />
          <ChevronRight className="w-4 h-4 text-[#718096]" aria-hidden="true" />
        </div>
      </motion.button>
    );
  }

  return (
    <motion.button
      type="button"
      onClick={() => onSelect(medicine)}
      whileHover={shouldReduceMotion ? undefined : { y: -3 }}
      transition={{ duration: 0.18 }}
      className="text-left dw-card p-5 hover:shadow-card-hover transition-all flex flex-col justify-between h-full group"
    >
      <div>
        <div className="flex items-start justify-between gap-2 mb-3">
          <div className="flex items-center gap-2.5">
            <div className="h-9 w-9 rounded-xl bg-[#E7F7F4] text-[#087F78] flex items-center justify-center shrink-0">
              <Pill className="w-4 h-4" aria-hidden="true" />
            </div>
            <div>
              <h3 className="text-base font-bold text-[#142D4E] group-hover:text-[#087F78] transition-colors">
                {medicine.name}
              </h3>
              <p className="text-xs text-[#718096]">
                {medicine.strength} • {medicine.formulation}
              </p>
            </div>
          </div>
          <span
            className={`text-[11px] font-semibold px-2 py-0.5 rounded-full ${
              medicine.active
                ? 'bg-[#13A89E]/10 text-[#087F78]'
                : 'bg-[#718096]/12 text-[#718096]'
            }`}
          >
            {medicine.active ? 'Active' : 'Inactive'}
          </span>
        </div>

        <div className="mb-3">
          <VerificationBadge status={medicine.verificationStatus} />
        </div>

        <div className="rounded-xl bg-[#F5F8FA] border border-[#E5EDF1] p-3 text-xs space-y-1.5">
          {medicine.dosageInstructions ? (
            <p className="text-[#182B3A] leading-relaxed">
              <span className="font-semibold text-[#142D4E]">Instructions: </span>
              {medicine.dosageInstructions}
            </p>
          ) : (
            <p className="text-[#5E45B8] flex items-start gap-1.5 leading-relaxed">
              <Info className="w-3.5 h-3.5 shrink-0 mt-0.5" aria-hidden="true" />
              <span>Dosage instructions omitted — awaiting verified prescription source.</span>
            </p>
          )}
          <p className="text-[#718096] flex items-center gap-1.5">
            <CalendarClock className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>Frequency: {medicine.frequency}</span>
          </p>
        </div>
      </div>

      <div className="mt-4 pt-3 border-t border-[#E5EDF1] flex items-center justify-between gap-2 text-[11px] text-[#718096]">
        <span className="inline-flex items-center gap-1 truncate">
          <FileText className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span className="truncate">{medicine.source}</span>
        </span>
        <span className="shrink-0 font-medium text-[#13A89E] inline-flex items-center gap-0.5">
          Details <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
        </span>
      </div>
    </motion.button>
  );
}
