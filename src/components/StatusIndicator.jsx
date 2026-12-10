import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const TONE_MAP = {
  success: {
    dot: 'bg-[#239B70]',
    ping: 'bg-[#239B70]/40',
    text: 'text-[#1A7B58]',
  },
  warning: {
    dot: 'bg-[#E6A23C]',
    ping: 'bg-[#E6A23C]/40',
    text: 'text-[#A66E14]',
  },
  danger: {
    dot: 'bg-[#D9535D]',
    ping: 'bg-[#D9535D]/40',
    text: 'text-[#B53741]',
  },
  teal: {
    dot: 'bg-[#13A89E]',
    ping: 'bg-[#13A89E]/40',
    text: 'text-[#087F78]',
  },
  violet: {
    dot: 'bg-[#8067D8]',
    ping: 'bg-[#8067D8]/40',
    text: 'text-[#5E45B8]',
  },
  neutral: {
    dot: 'bg-[#718096]',
    ping: 'bg-[#718096]/30',
    text: 'text-[#718096]',
  },
};

export default function StatusIndicator({ label, tone = 'teal', pulse = false }) {
  const shouldReduceMotion = useReducedMotion();
  const styles = TONE_MAP[tone] || TONE_MAP.neutral;

  return (
    <span className="inline-flex items-center gap-2 text-xs font-medium">
      <span className="relative flex h-2.5 w-2.5">
        {pulse && !shouldReduceMotion && (
          <motion.span
            className={`absolute inline-flex h-full w-full rounded-full ${styles.ping}`}
            animate={{ scale: [1, 1.8, 1], opacity: [0.7, 0, 0.7] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
          />
        )}
        <span className={`relative inline-flex rounded-full h-2.5 w-2.5 ${styles.dot}`} />
      </span>
      {label && <span className={styles.text}>{label}</span>}
    </span>
  );
}
