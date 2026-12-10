import React from 'react';
import {
  CheckCircle2,
  AlertTriangle,
  AlertOctagon,
  HelpCircle,
} from 'lucide-react';

const STATUS_STYLES = {
  Verified: {
    bg: 'bg-[#239B70]/10',
    border: 'border-[#239B70]/25',
    text: 'text-[#1A7B58]',
    icon: CheckCircle2,
    dot: 'bg-[#239B70]',
  },
  'Needs Review': {
    bg: 'bg-[#E6A23C]/12',
    border: 'border-[#E6A23C]/30',
    text: 'text-[#A66E14]',
    icon: AlertTriangle,
    dot: 'bg-[#E6A23C]',
  },
  'Conflicting Information': {
    bg: 'bg-[#D9535D]/10',
    border: 'border-[#D9535D]/25',
    text: 'text-[#B53741]',
    icon: AlertOctagon,
    dot: 'bg-[#D9535D]',
  },
  'Incomplete Information': {
    bg: 'bg-[#8067D8]/10',
    border: 'border-[#8067D8]/25',
    text: 'text-[#5E45B8]',
    icon: HelpCircle,
    dot: 'bg-[#8067D8]',
  },
};

export default function VerificationBadge({ status, size = 'md' }) {
  const config = STATUS_STYLES[status] || STATUS_STYLES['Needs Review'];
  const Icon = config.icon;
  const padding = size === 'sm' ? 'px-2 py-0.5 text-[11px]' : 'px-2.5 py-1 text-xs';

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border font-semibold whitespace-nowrap ${padding} ${config.bg} ${config.border} ${config.text}`}
    >
      <Icon className={size === 'sm' ? 'w-3 h-3 shrink-0' : 'w-3.5 h-3.5 shrink-0'} aria-hidden="true" />
      <span>{status}</span>
    </span>
  );
}
