import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Sparkles, User, BookOpen } from 'lucide-react';

export default function ChatMessage({ message }) {
  const isAssistant = message.role === 'assistant';
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
      className={`flex items-start gap-3 ${isAssistant ? '' : 'flex-row-reverse'}`}
    >
      <div
        className={`h-9 w-9 rounded-xl flex items-center justify-center shrink-0 ${
          isAssistant
            ? 'bg-[#8067D8]/14 text-[#8067D8] border border-[#8067D8]/25'
            : 'bg-[#142D4E] text-white'
        }`}
      >
        {isAssistant ? (
          <Sparkles className="w-4 h-4" aria-hidden="true" />
        ) : (
          <User className="w-4 h-4" aria-hidden="true" />
        )}
      </div>

      <div className={`max-w-[85%] sm:max-w-[75%] space-y-2 ${isAssistant ? '' : 'items-end flex flex-col'}`}>
        <div
          className={`rounded-2xl px-4 py-3 text-sm leading-relaxed ${
            isAssistant
              ? 'bg-white border border-[#E5EDF1] text-[#182B3A] shadow-sm'
              : 'bg-[#142D4E] text-white'
          }`}
        >
          <p>{message.text}</p>
        </div>

        {isAssistant && message.sources && message.sources.length > 0 && (
          <div className="flex flex-wrap items-center gap-1.5 px-1">
            <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#8067D8]">
              <BookOpen className="w-3 h-3" aria-hidden="true" />
              Sources:
            </span>
            {message.sources.map((src, i) => (
              <span
                key={i}
                className="text-[11px] px-2 py-0.5 rounded-full bg-[#8067D8]/8 border border-[#8067D8]/20 text-[#5E45B8]"
              >
                {src}
              </span>
            ))}
          </div>
        )}

        <span className="text-[10px] text-[#718096] px-1 block">{message.timestamp}</span>
      </div>
    </motion.div>
  );
}
