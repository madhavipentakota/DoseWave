import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  AlertOctagon,
  AlertTriangle,
  Info,
  Bell,
  Check,
  ArrowRight,
} from 'lucide-react';

const SEVERITY_MAP = {
  High: {
    border: 'border-l-4 border-l-[#D9535D]',
    badge: 'bg-[#D9535D]/10 text-[#B53741] border-[#D9535D]/25',
    iconBg: 'bg-[#D9535D]/12 text-[#D9535D]',
    Icon: AlertOctagon,
  },
  Moderate: {
    border: 'border-l-4 border-l-[#E6A23C]',
    badge: 'bg-[#E6A23C]/12 text-[#A66E14] border-[#E6A23C]/30',
    iconBg: 'bg-[#E6A23C]/15 text-[#A66E14]',
    Icon: AlertTriangle,
  },
  Low: {
    border: 'border-l-4 border-l-[#13A89E]',
    badge: 'bg-[#E7F7F4] text-[#087F78] border-[#13A89E]/25',
    iconBg: 'bg-[#E7F7F4] text-[#087F78]',
    Icon: Bell,
  },
};

export default function AlertCard({ alert, onAcknowledge, onReview }) {
  const shouldReduceMotion = useReducedMotion();
  const cfg = SEVERITY_MAP[alert.severity] || {
    border: 'border-l-4 border-l-[#203F61]',
    badge: 'bg-[#F5F8FA] text-[#203F61] border-[#E5EDF1]',
    iconBg: 'bg-[#F5F8FA] text-[#203F61]',
    Icon: Info,
  };
  const Icon = cfg.Icon;

  return (
    <motion.div
      layout={!shouldReduceMotion}
      className={`dw-card ${cfg.border} p-5 transition-shadow hover:shadow-card-hover ${
        alert.acknowledged ? 'opacity-80' : ''
      }`}
    >
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
        <div className="flex items-start gap-3.5">
          <div className={`h-10 w-10 rounded-xl flex items-center justify-center shrink-0 ${cfg.iconBg}`}>
            <Icon className="w-5 h-5" aria-hidden="true" />
          </div>
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full border ${cfg.badge}`}
              >
                {alert.severity} Priority • {alert.category}
              </span>
              <span className="text-xs text-[#718096]">{alert.date}</span>
              {alert.acknowledged && (
                <span className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-[#239B70]/10 text-[#1A7B58]">
                  Reviewed / Acknowledged
                </span>
              )}
            </div>

            <h3 className="text-base font-bold text-[#142D4E]">{alert.title}</h3>
            <p className="text-sm text-[#182B3A] leading-relaxed">{alert.explanation}</p>

            <div className="flex flex-wrap gap-x-5 gap-y-1 pt-1 text-xs text-[#718096]">
              <span>
                <strong className="text-[#203F61]">Medicine:</strong> {alert.relatedMedicine}
              </span>
              <span>
                <strong className="text-[#203F61]">Source:</strong> {alert.source}
              </span>
            </div>

            <div className="mt-2 rounded-xl bg-[#F5F8FA] border border-[#E5EDF1] px-3.5 py-2.5 text-xs text-[#182B3A]">
              <span className="font-semibold text-[#142D4E]">Recommended Next Step: </span>
              {alert.recommendedNextStep}
            </div>
          </div>
        </div>

        <div className="flex sm:flex-col items-center sm:items-end gap-2 shrink-0">
          {onReview && (
            <button
              type="button"
              onClick={() => onReview(alert)}
              className="px-3.5 py-2 rounded-xl bg-[#13A89E] hover:bg-[#087F78] text-white text-xs font-semibold inline-flex items-center gap-1.5 transition-colors"
            >
              <span>Inspect Record</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          )}
          {onAcknowledge && (
            <button
              type="button"
              onClick={() => onAcknowledge(alert.id)}
              className={`px-3 py-1.5 rounded-xl border text-xs font-medium inline-flex items-center gap-1.5 transition-colors ${
                alert.acknowledged
                  ? 'border-[#239B70]/30 bg-[#239B70]/10 text-[#1A7B58]'
                  : 'border-[#E5EDF1] bg-white text-[#203F61] hover:bg-[#F5F8FA]'
              }`}
            >
              <Check className="w-3.5 h-3.5" />
              <span>{alert.acknowledged ? 'Acknowledged' : 'Mark Acknowledged'}</span>
            </button>
          )}
        </div>
      </div>
    </motion.div>
  );
}
