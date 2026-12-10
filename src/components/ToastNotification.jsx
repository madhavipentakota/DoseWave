import React from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { CheckCircle2, Info, AlertTriangle, X } from 'lucide-react';
import { useApp } from '../context/AppContext';

const TOAST_STYLE = {
  success: {
    icon: CheckCircle2,
    border: 'border-[#239B70]/30',
    iconBg: 'bg-[#239B70]/12 text-[#239B70]',
  },
  warning: {
    icon: AlertTriangle,
    border: 'border-[#E6A23C]/35',
    iconBg: 'bg-[#E6A23C]/15 text-[#A66E14]',
  },
  info: {
    icon: Info,
    border: 'border-[#13A89E]/30',
    iconBg: 'bg-[#E7F7F4] text-[#087F78]',
  },
};

export default function ToastNotification() {
  const { toasts, dismissToast } = useApp();
  const shouldReduceMotion = useReducedMotion();

  return (
    <div
      className="fixed bottom-4 right-4 z-[60] flex flex-col gap-2.5 max-w-sm w-[calc(100vw-2rem)] pointer-events-none"
      aria-live="polite"
    >
      <AnimatePresence>
        {toasts.map((toast) => {
          const style = TOAST_STYLE[toast.type] || TOAST_STYLE.info;
          const Icon = style.icon;
          return (
            <motion.div
              key={toast.id}
              initial={shouldReduceMotion ? false : { opacity: 0, x: 40, scale: 0.96 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, x: 40, scale: 0.96 }}
              transition={{ duration: 0.22 }}
              className={`pointer-events-auto bg-white border ${style.border} rounded-2xl shadow-floating p-3.5 flex items-start gap-3`}
            >
              <div className={`h-8 w-8 rounded-lg flex items-center justify-center shrink-0 ${style.iconBg}`}>
                <Icon className="w-4 h-4" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-[#142D4E]">{toast.title}</p>
                {toast.message && (
                  <p className="text-xs text-[#718096] mt-0.5 leading-snug">{toast.message}</p>
                )}
              </div>
              <button
                type="button"
                onClick={() => dismissToast(toast.id)}
                aria-label="Dismiss notification"
                className="p-1 rounded-md text-[#718096] hover:text-[#182B3A] hover:bg-[#F5F8FA]"
              >
                <X className="w-4 h-4" />
              </button>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
