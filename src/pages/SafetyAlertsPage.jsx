import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { BellRing, ShieldAlert, Filter } from 'lucide-react';
import AlertCard from '../components/AlertCard';
import EmptyState from '../components/EmptyState';
import PageTransition from '../components/PageTransition';
import { useApp } from '../context/AppContext';

const CATEGORIES = [
  'All',
  'Critical review required',
  'Medication discrepancy',
  'Incomplete information',
  'Interaction information',
  'Reminder notifications',
];

export default function SafetyAlertsPage() {
  const { alerts, acknowledgeAlert } = useApp();
  const navigate = useNavigate();

  const [category, setCategory] = useState('All');
  const [tab, setTab] = useState('active'); // 'active' | 'history' | 'all'

  const highPriorityUnacked = alerts.filter(
    (a) => a.severity === 'High' && !a.acknowledged
  );

  const filtered = useMemo(() => {
    return alerts.filter((a) => {
      const catMatch = category === 'All' || a.category === category;
      const tabMatch =
        tab === 'all' ||
        (tab === 'active' && !a.acknowledged) ||
        (tab === 'history' && a.acknowledged);
      return catMatch && tabMatch;
    });
  }, [alerts, category, tab]);

  return (
    <PageTransition className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#142D4E]">Safety Alerts Center</h1>
          <p className="text-sm text-[#718096]">
            Review discrepancies, potential allergy conflicts, incomplete records, and interaction notices.
          </p>
        </div>

        <div className="inline-flex rounded-xl border border-[#E5EDF1] bg-white p-1 w-fit">
          {[
            { id: 'active', label: `Active (${alerts.filter((a) => !a.acknowledged).length})` },
            { id: 'history', label: `History (${alerts.filter((a) => a.acknowledged).length})` },
            { id: 'all', label: 'All' },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                tab === t.id
                  ? 'bg-[#142D4E] text-white'
                  : 'text-[#718096] hover:text-[#142D4E]'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* Persistent High-Severity Banner — never silently hidden */}
      {highPriorityUnacked.length > 0 && (
        <div className="rounded-2xl bg-[#D9535D]/10 border border-[#D9535D]/30 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-start gap-3">
            <ShieldAlert className="w-5 h-5 text-[#D9535D] shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-bold text-[#B53741]">
                {highPriorityUnacked.length} high-priority safety notice(s) require your attention
              </p>
              <p className="text-xs text-[#182B3A]">
                High-severity warnings remain pinned until reviewed with a healthcare professional.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => navigate('/dashboard/verification')}
            className="px-4 py-2 rounded-xl bg-[#D9535D] text-white text-xs font-semibold shrink-0 hover:opacity-95"
          >
            Open Truth Center
          </button>
        </div>
      )}

      {/* Category Pills */}
      <div className="dw-card p-4 flex flex-wrap items-center gap-2">
        <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#718096] mr-1">
          <Filter className="w-3.5 h-3.5" /> Category:
        </span>
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setCategory(cat)}
            className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-colors ${
              category === cat
                ? 'bg-[#142D4E] text-white border-[#142D4E]'
                : 'bg-[#F5F8FA] text-[#203F61] border-[#E5EDF1] hover:border-[#13A89E]'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          icon={BellRing}
          title="No alerts in this view"
          description="Adjust your category or switch between Active and History tabs."
          actionLabel="Show All Alerts"
          onAction={() => {
            setCategory('All');
            setTab('all');
          }}
        />
      ) : (
        <div className="space-y-4">
          {filtered.map((alert) => (
            <AlertCard
              key={alert.id}
              alert={alert}
              onAcknowledge={acknowledgeAlert}
              onReview={() => navigate('/dashboard/verification')}
            />
          ))}
        </div>
      )}
    </PageTransition>
  );
}
