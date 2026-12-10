import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const ACCENT_MAP = {
  navy: 'bg-[#142D4E]/8 text-[#142D4E]',
  teal: 'bg-[#E7F7F4] text-[#087F78]',
  success: 'bg-[#239B70]/12 text-[#239B70]',
  warning: 'bg-[#E6A23C]/15 text-[#A66E14]',
  danger: 'bg-[#D9535D]/12 text-[#D9535D]',
  violet: 'bg-[#8067D8]/12 text-[#8067D8]',
};

export default function StatCard({
  title,
  value,
  subtitle,
  icon: Icon,
  accent = 'teal',
  badge,
  onClick,
}) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      whileHover={shouldReduceMotion ? undefined : { y: -3 }}
      transition={{ duration: 0.2, ease: 'easeOut' }}
      onClick={onClick}
      className={`dw-card p-5 transition-shadow hover:shadow-card-hover ${
        onClick ? 'cursor-pointer' : ''
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="space-y-1">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#718096]">{title}</p>
          <p className="text-2xl sm:text-3xl font-bold text-[#142D4E] tracking-tight">{value}</p>
        </div>
        {Icon && (
          <div
            className={`h-11 w-11 rounded-xl flex items-center justify-center shrink-0 ${
              ACCENT_MAP[accent] || ACCENT_MAP.teal
            }`}
          >
            <Icon className="w-5 h-5" aria-hidden="true" />
          </div>
        )}
      </div>
      <div className="mt-3 flex items-center justify-between gap-2">
        {subtitle && <p className="text-xs text-[#718096] leading-snug">{subtitle}</p>}
        {badge && (
          <span className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-[#F5F8FA] border border-[#E5EDF1] text-[#203F61] shrink-0">
            {badge}
          </span>
        )}
      </div>
    </motion.div>
  );
}
