import React, { useState, useRef, useEffect } from 'react';
import { Sparkles, Send, Info, ShieldCheck } from 'lucide-react';
import ChatMessage from '../components/ChatMessage';
import PageTransition from '../components/PageTransition';
import { useApp } from '../context/AppContext';
import { AI_SUGGESTED_QUESTIONS } from '../data/mockData';

export default function AIAssistantPage() {
  const { chatHistory, sendChatMessage } = useApp();
  const [input, setInput] = useState('');
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatHistory]);

  const handleSend = (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    sendChatMessage(input);
    setInput('');
  };

  return (
    <PageTransition className="space-y-5 max-w-5xl">
      {/* Header */}
      <div className="dw-card p-5 sm:p-6 border-l-4 border-l-[#8067D8] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3.5">
          <div className="h-11 w-11 rounded-2xl bg-[#8067D8]/14 text-[#8067D8] flex items-center justify-center shrink-0">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl sm:text-2xl font-bold text-[#142D4E]">
                DoseWave AI Assistant
              </h1>
              <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-[#8067D8]/12 text-[#5E45B8]">
                Informational Prototype
              </span>
            </div>
            <p className="text-sm text-[#718096] mt-0.5">
              Understand your medication information in simple language.
            </p>
          </div>
        </div>

        <div className="rounded-xl bg-[#8067D8]/8 border border-[#8067D8]/20 px-3.5 py-2 text-[11px] text-[#5E45B8] max-w-xs">
          Informational assistant only (not a doctor). Uses predefined sample replies in this frontend prototype.
        </div>
      </div>

      {/* Chat Container */}
      <div className="dw-card flex flex-col h-[560px] overflow-hidden">
        {/* Suggested Prompts Bar */}
        <div className="px-5 py-3 border-b border-[#E5EDF1] bg-[#F5F8FA]/80">
          <p className="text-[11px] font-bold uppercase tracking-wider text-[#718096] mb-2">
            Suggested Questions
          </p>
          <div className="flex flex-wrap gap-2">
            {AI_SUGGESTED_QUESTIONS.map((q) => (
              <button
                key={q}
                type="button"
                onClick={() => sendChatMessage(q)}
                className="px-3 py-1.5 rounded-full bg-white border border-[#8067D8]/30 hover:bg-[#8067D8]/10 text-xs font-medium text-[#5E45B8] transition-colors"
              >
                {q}
              </button>
            ))}
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto dw-scrollbar p-5 space-y-5 bg-[#F5F8FA]/40">
          {chatHistory.map((msg) => (
            <ChatMessage key={msg.id} message={msg} />
          ))}
          <div ref={bottomRef} />
        </div>

        {/* Input Form */}
        <form
          onSubmit={handleSend}
          className="p-4 border-t border-[#E5EDF1] bg-white flex items-center gap-3"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about a medication warning, label phrase, or review status..."
            aria-label="Ask DoseWave AI Assistant"
            className="flex-1 px-4 py-2.5 rounded-xl border border-[#E5EDF1] text-sm focus:outline-none focus:border-[#8067D8] focus:ring-2 focus:ring-[#8067D8]/15"
          />
          <button
            type="submit"
            className="px-4 py-2.5 rounded-xl bg-[#8067D8] hover:bg-[#6A51C4] text-white text-sm font-semibold inline-flex items-center gap-2 transition-colors shrink-0"
          >
            <span>Send</span>
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>

      <div className="flex items-center gap-2 text-xs text-[#718096] px-1">
        <ShieldCheck className="w-4 h-4 text-[#8067D8] shrink-0" />
        <span>
          <Info className="w-3.5 h-3.5 inline mr-1" />
          Source references appear beneath assistant answers so you can cross-check every explanation with your pharmacist or physician.
        </span>
      </div>
    </PageTransition>
  );
}
