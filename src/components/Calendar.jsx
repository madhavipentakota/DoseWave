import React from 'react';
import { CheckCircle2, Clock, SkipForward, Bell, BellOff } from 'lucide-react';

const STATUS_STYLE = {
  Taken: {
    pill: 'bg-[#239B70]/12 text-[#1A7B58] border-[#239B70]/25',
    icon: CheckCircle2,
  },
  Pending: {
    pill: 'bg-[#E6A23C]/12 text-[#A66E14] border-[#E6A23C]/25',
    icon: Clock,
  },
  Skipped: {
    pill: 'bg-[#718096]/12 text-[#718096] border-[#718096]/25',
    icon: SkipForward,
  },
};

export default function Calendar({
  view = 'daily',
  scheduleItems,
  onStatusChange,
  onToggleReminder,
}) {
  const weekDays = [
    { offset: -2, label: 'Tue', date: 'Dec 8' },
    { offset: -1, label: 'Wed', date: 'Dec 9' },
    { offset: 0, label: 'Thu (Today)', date: 'Dec 10' },
    { offset: 1, label: 'Fri', date: 'Dec 11' },
    { offset: 2, label: 'Sat', date: 'Dec 12' },
    { offset: 3, label: 'Sun', date: 'Dec 13' },
    { offset: 4, label: 'Mon', date: 'Dec 14' },
  ];

  if (view === 'weekly') {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-3.5">
        {weekDays.map((day) => {
          const items = scheduleItems.filter((s) => s.dayOffset === day.offset);
          const isToday = day.offset === 0;
          return (
            <div
              key={day.date}
              className={`dw-card p-4 ${isToday ? 'ring-2 ring-[#13A89E]/40 border-[#13A89E]' : ''}`}
            >
              <div className="flex items-center justify-between pb-2.5 mb-3 border-b border-[#E5EDF1]">
                <div>
                  <p className="text-xs font-semibold text-[#142D4E]">{day.label}</p>
                  <p className="text-[11px] text-[#718096]">{day.date}</p>
                </div>
                {isToday && (
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#E7F7F4] text-[#087F78]">
                    TODAY
                  </span>
                )}
              </div>
              {items.length === 0 ? (
                <p className="text-xs text-[#718096] py-3">
                  Verified daily medications continue per Rx instructions.
                </p>
              ) : (
                <div className="space-y-2.5">
                  {items.map((item) => {
                    const st = STATUS_STYLE[item.status] || STATUS_STYLE.Pending;
                    const Icon = st.icon;
                    return (
                      <div
                        key={item.id}
                        className="rounded-xl bg-[#F5F8FA] border border-[#E5EDF1] p-2.5 space-y-1.5"
                      >
                        <div className="flex items-center justify-between gap-1">
                          <span className="text-[11px] font-bold text-[#142D4E]">{item.time}</span>
                          <span
                            className={`inline-flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded-full border ${st.pill}`}
                          >
                            <Icon className="w-3 h-3" />
                            {item.status}
                          </span>
                        </div>
                        <p className="text-xs font-semibold text-[#182B3A] leading-snug">
                          {item.medicineName}
                        </p>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>
    );
  }

  if (view === 'monthly') {
    const daysInMonth = Array.from({ length: 31 }, (_, i) => i + 1);
    return (
      <div className="dw-card p-5">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-base font-bold text-[#142D4E]">December 2026 (Sample Schedule)</h3>
          <span className="text-xs text-[#718096]">Only verified Rx schedules shown</span>
        </div>
        <div className="grid grid-cols-7 gap-1.5 text-center text-[11px] font-semibold text-[#718096] mb-2">
          {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((d) => (
            <div key={d} className="py-1">
              {d}
            </div>
          ))}
        </div>
        <div className="grid grid-cols-7 gap-1.5">
          <div className="h-16 sm:h-20 rounded-xl bg-[#F5F8FA]/40" />
          {daysInMonth.map((dayNum) => {
            const isToday = dayNum === 10;
            const hasWeeklyVitD = dayNum % 7 === 6;
            return (
              <div
                key={dayNum}
                className={`h-16 sm:h-20 rounded-xl border p-1.5 flex flex-col justify-between text-left transition-colors ${
                  isToday
                    ? 'border-[#13A89E] bg-[#E7F7F4]/60'
                    : 'border-[#E5EDF1] bg-white hover:bg-[#F5F8FA]/70'
                }`}
              >
                <span
                  className={`text-xs font-bold ${
                    isToday ? 'text-[#087F78]' : 'text-[#142D4E]'
                  }`}
                >
                  {dayNum}
                </span>
                <div className="space-y-0.5">
                  <div className="h-1.5 w-full rounded-full bg-[#13A89E]/75" title="Daily Verified Rx" />
                  {hasWeeklyVitD && (
                    <div className="h-1.5 w-3/4 rounded-full bg-[#239B70]" title="Weekly Vitamin D3" />
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  // Daily view (default)
  const todayItems = scheduleItems.filter((s) => s.dayOffset === 0);
  return (
    <div className="space-y-3">
      {todayItems.map((item) => {
        const st = STATUS_STYLE[item.status] || STATUS_STYLE.Pending;
        const Icon = st.icon;
        return (
          <div
            key={item.id}
            className="dw-card p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
          >
            <div className="flex items-start gap-4">
              <div className="px-3 py-2 rounded-xl bg-[#142D4E] text-white text-center shrink-0 min-w-[84px]">
                <p className="text-xs font-bold">{item.time}</p>
                <p className="text-[10px] text-[#E7F7F4]/80">Verified Rx</p>
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h4 className="text-sm sm:text-base font-bold text-[#142D4E]">
                    {item.medicineName}
                  </h4>
                  <span
                    className={`inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-0.5 rounded-full border ${st.pill}`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    {item.status}
                  </span>
                </div>
                <p className="text-xs text-[#718096] mt-1">{item.prescribedInstructions}</p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => onToggleReminder(item.id)}
                className={`px-3 py-1.5 rounded-xl border text-xs font-medium inline-flex items-center gap-1.5 transition-colors ${
                  item.reminderEnabled
                    ? 'border-[#13A89E]/30 bg-[#E7F7F4] text-[#087F78]'
                    : 'border-[#E5EDF1] bg-white text-[#718096]'
                }`}
              >
                {item.reminderEnabled ? (
                  <>
                    <Bell className="w-3.5 h-3.5" /> Reminder On
                  </>
                ) : (
                  <>
                    <BellOff className="w-3.5 h-3.5" /> Muted
                  </>
                )}
              </button>

              {['Taken', 'Pending', 'Skipped'].map((statusOpt) => (
                <button
                  key={statusOpt}
                  type="button"
                  onClick={() => onStatusChange(item.id, statusOpt)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors ${
                    item.status === statusOpt
                      ? 'bg-[#142D4E] text-white'
                      : 'bg-[#F5F8FA] text-[#203F61] hover:bg-[#E5EDF1]'
                  }`}
                >
                  {statusOpt}
                </button>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
