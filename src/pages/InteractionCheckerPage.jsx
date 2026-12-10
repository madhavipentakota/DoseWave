import React, { useState, useMemo } from 'react';
import { GitCompare, ShieldAlert, CheckCircle2, HelpCircle, BookOpen, Info } from 'lucide-react';
import PageTransition from '../components/PageTransition';
import EmptyState from '../components/EmptyState';
import { useApp } from '../context/AppContext';
import { INTERACTION_RULES } from '../data/mockData';

const SEVERITY_BADGE = {
  High: 'bg-[#D9535D]/12 text-[#B53741] border-[#D9535D]/30',
  Moderate: 'bg-[#E6A23C]/15 text-[#A66E14] border-[#E6A23C]/35',
  Low: 'bg-[#239B70]/12 text-[#1A7B58] border-[#239B70]/30',
  Unknown: 'bg-[#8067D8]/12 text-[#5E45B8] border-[#8067D8]/30',
};

export default function InteractionCheckerPage() {
  const { medications } = useApp();
  const [selectedNames, setSelectedNames] = useState(['Ibuprofen', 'Lisinopril']);

  const toggleMedicine = (name) => {
    setSelectedNames((prev) =>
      prev.includes(name) ? prev.filter((n) => n !== name) : [...prev, name]
    );
  };

  const pairResults = useMemo(() => {
    if (selectedNames.length < 2) return [];
    const results = [];
    for (let i = 0; i < selectedNames.length; i += 1) {
      for (let j = i + 1; j < selectedNames.length; j += 1) {
        const a = selectedNames[i];
        const b = selectedNames[j];
        const match = INTERACTION_RULES.find(
          (r) =>
            (r.pair[0] === a && r.pair[1] === b) ||
            (r.pair[0] === b && r.pair[1] === a)
        );
        if (match) {
          results.push({ id: `${a}-${b}`, a, b, ...match });
        } else {
          results.push({
            id: `${a}-${b}`,
            a,
            b,
            severity: 'Unknown',
            status: 'Pair Not Confirmed in Sample Prototype Reference',
            explanation:
              'This frontend prototype does not compute live drug interactions outside its curated sample reference dataset.',
            citation: 'Sample Reference Index v2.4 (Unlisted Pair)',
            recommendation:
              'Ask a pharmacist or physician to check this specific medication combination using an authorized clinical database.',
          });
        }
      }
    }
    return results;
  }, [selectedNames]);

  return (
    <PageTransition className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#142D4E]">Drug Interaction Checker</h1>
        <p className="text-sm text-[#718096]">
          Select two or more medicines to review documented reference interactions and severity labels.
        </p>
      </div>

      {/* Required Educational Disclaimer */}
      <div className="rounded-2xl bg-[#142D4E] text-white px-5 py-4 flex items-start gap-3">
        <Info className="w-5 h-5 text-[#13A89E] shrink-0 mt-0.5" />
        <p className="text-xs sm:text-sm leading-relaxed">
          <strong>Educational Support Notice:</strong> Interaction information is for educational support and does not replace professional medical advice. Never stop or reschedule medicines without consulting your doctor or pharmacist.
        </p>
      </div>

      {/* Medicine Selector */}
      <div className="dw-card p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-sm font-bold text-[#142D4E]">
            Select Medicines to Compare ({selectedNames.length} selected)
          </h2>
          <button
            type="button"
            onClick={() => setSelectedNames([])}
            className="text-xs font-semibold text-[#718096] hover:text-[#142D4E]"
          >
            Clear selection
          </button>
        </div>

        <div className="flex flex-wrap gap-2.5">
          {medications.map((m) => {
            const active = selectedNames.includes(m.name);
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => toggleMedicine(m.name)}
                className={`px-3.5 py-2 rounded-xl border text-xs font-semibold transition-all inline-flex items-center gap-2 ${
                  active
                    ? 'bg-[#13A89E] text-white border-[#13A89E] shadow-sm'
                    : 'bg-[#F5F8FA] text-[#142D4E] border-[#E5EDF1] hover:border-[#13A89E]'
                }`}
              >
                <span>{m.name}</span>
                <span className={`text-[10px] ${active ? 'text-white/85' : 'text-[#718096]'}`}>
                  {m.strength}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Results */}
      {selectedNames.length < 2 ? (
        <EmptyState
          icon={GitCompare}
          title="Select at least two medicines"
          description="Choose two or more medications above to view sample reference interaction checks."
        />
      ) : (
        <div className="space-y-4">
          {pairResults.map((res) => (
            <div key={res.id} className="dw-card p-5 sm:p-6 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#E5EDF1]">
                <div className="flex items-center gap-2.5">
                  <div className="h-9 w-9 rounded-xl bg-[#E7F7F4] text-[#087F78] flex items-center justify-center">
                    <GitCompare className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-[#142D4E]">
                      {res.a} + {res.b}
                    </h3>
                    <p className="text-xs text-[#718096]">{res.status}</p>
                  </div>
                </div>

                <span
                  className={`inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1 rounded-full border ${
                    SEVERITY_BADGE[res.severity] || SEVERITY_BADGE.Unknown
                  }`}
                >
                  {res.severity === 'High' || res.severity === 'Moderate' ? (
                    <ShieldAlert className="w-3.5 h-3.5" />
                  ) : res.severity === 'Low' ? (
                    <CheckCircle2 className="w-3.5 h-3.5" />
                  ) : (
                    <HelpCircle className="w-3.5 h-3.5" />
                  )}
                  Severity: {res.severity}
                </span>
              </div>

              <p className="text-sm text-[#182B3A] leading-relaxed">{res.explanation}</p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1 text-xs">
                <div className="rounded-xl bg-[#F5F8FA] border border-[#E5EDF1] p-3.5">
                  <p className="font-bold text-[#142D4E] flex items-center gap-1.5 mb-1">
                    <BookOpen className="w-3.5 h-3.5 text-[#13A89E]" />
                    Source Citation
                  </p>
                  <p className="text-[#718096]">{res.citation}</p>
                </div>
                <div className="rounded-xl bg-[#E7F7F4]/60 border border-[#13A89E]/25 p-3.5">
                  <p className="font-bold text-[#087F78] mb-1">Review Recommendation</p>
                  <p className="text-[#182B3A]">{res.recommendation}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </PageTransition>
  );
}
