import React, { useState } from 'react';
import { CalendarDays, BellRing, ShieldCheck, Info } from 'lucide-react';
import Calendar from '../components/Calendar';
import PageTransition from '../components/PageTransition';
import { useApp } from '../context/AppContext';

export default function MedicationSchedulePage() {
  const { schedule, toggleScheduleStatus, toggleScheduleReminder } = useApp();
  const [view, setView] = useState('daily');

  const activeReminders = schedule.filter((s) => s.reminderEnabled && s.dayOffset >= 0);

  return (
    <PageTransition className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#142D4E]">Medication Schedule</h1>
          <p className="text-sm text-[#718096]">
            Calendar schedule generated strictly from verified prescription instructions.
          </p>
        </div>

        <div className="inline-flex rounded-xl border border-[#E5EDF1] bg-white p-1 w-fit">
          {[
            { id: 'daily', label: 'Daily' },
            { id: 'weekly', label: 'Weekly' },
            { id: 'monthly', label: 'Monthly' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setView(tab.id)}
              className={`px-4 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                view === tab.id
                  ? 'bg-[#142D4E] text-white'
                  : 'text-[#718096] hover:text-[#142D4E]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Clinical Boundary Note */}
      <div className="rounded-2xl bg-[#E7F7F4] border border-[#13A89E]/25 px-4 py-3 flex items-start gap-2.5 text-xs text-[#087F78]">
        <ShieldCheck className="w-4 h-4 shrink-0 mt-0.5" />
        <span>
          <strong>Verified-Source Rule:</strong> DoseWave never generates a new dosage or administration interval. Medicines with unconfirmed or conflicting records (e.g., Paracetamol, Lisinopril) are withheld from automated scheduling until verified.
        </span>
      </div>

      <Calendar
        view={view}
        scheduleItems={schedule}
        onStatusChange={toggleScheduleStatus}
        onToggleReminder={toggleScheduleReminder}
      />

      {/* Sample Reminder Notifications */}
      <div className="dw-card p-5 space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-bold text-[#142D4E] flex items-center gap-2">
            <BellRing className="w-4 h-4 text-[#13A89E]" />
            Sample Reminder Notifications
          </h2>
          <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-[#F5F8FA] border border-[#E5EDF1] text-[#718096]">
            Simulated Queue
          </span>
        </div>

        {activeReminders.length === 0 ? (
          <p className="text-xs text-[#718096] flex items-center gap-1.5">
            <Info className="w-4 h-4" /> All upcoming dose reminders are currently muted.
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {activeReminders.map((rem) => (
              <div
                key={rem.id}
                className="rounded-xl bg-[#F5F8FA] border border-[#E5EDF1] p-3.5 flex items-center justify-between gap-3"
              >
                <div className="min-w-0">
                  <p className="text-xs font-bold text-[#142D4E] truncate">{rem.medicineName}</p>
                  <p className="text-[11px] text-[#718096] mt-0.5">
                    <CalendarDays className="w-3 h-3 inline mr-1 text-[#13A89E]" />
                    {rem.dayOffset === 0 ? 'Today' : `In ${rem.dayOffset} days`} at {rem.time}
                  </p>
                </div>
                <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-[#E7F7F4] text-[#087F78] shrink-0">
                  {rem.status}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </PageTransition>
  );
}
