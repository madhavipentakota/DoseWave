import React from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import {
  ArrowLeft,
  ShieldCheck,
  Pill,
  FileText,
  Building2,
  Calendar,
  UserCheck,
  Info,
  Sparkles,
} from 'lucide-react';
import VerificationBadge from '../components/VerificationBadge';
import PageTransition from '../components/PageTransition';
import EmptyState from '../components/EmptyState';
import { useApp } from '../context/AppContext';

export default function MedicationDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { medications } = useApp();

  const med = medications.find((m) => m.id === id);

  if (!med) {
    return (
      <EmptyState
        title="Medication record not found"
        description="The requested sample medication could not be found in your workspace."
        actionLabel="Back to My Medications"
        onAction={() => navigate('/dashboard/medications')}
      />
    );
  }

  return (
    <PageTransition className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => navigate('/dashboard/medications')}
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#142D4E] hover:text-[#13A89E] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to My Medications
        </button>

        <div className="flex flex-wrap gap-2.5">
          <Link
            to={`/dashboard/verification?medId=${med.id}`}
            className="px-4 py-2 rounded-xl bg-[#142D4E] hover:bg-[#203F61] text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-2 transition-colors"
          >
            <ShieldCheck className="w-4 h-4 text-[#13A89E]" />
            Open in Truth Center
          </Link>
          <Link
            to="/dashboard/assistant"
            className="px-4 py-2 rounded-xl bg-[#8067D8]/12 border border-[#8067D8]/25 text-[#5E45B8] text-xs sm:text-sm font-semibold inline-flex items-center gap-2"
          >
            <Sparkles className="w-4 h-4 text-[#8067D8]" />
            Ask AI Assistant
          </Link>
        </div>
      </div>

      <div className="dw-card p-6 sm:p-8 space-y-6">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 pb-5 border-b border-[#E5EDF1]">
          <div className="flex items-start gap-4">
            <div className="h-12 w-12 rounded-2xl bg-[#E7F7F4] text-[#087F78] flex items-center justify-center shrink-0">
              <Pill className="w-6 h-6" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <h1 className="text-2xl font-bold text-[#142D4E]">{med.name}</h1>
                <span
                  className={`text-xs font-semibold px-2.5 py-0.5 rounded-full ${
                    med.active
                      ? 'bg-[#13A89E]/12 text-[#087F78]'
                      : 'bg-[#718096]/15 text-[#718096]'
                  }`}
                >
                  {med.active ? 'Active' : 'Inactive'}
                </span>
              </div>
              <p className="text-sm text-[#718096] mt-1">
                Generic: {med.genericName} • {med.strength} • {med.formulation}
              </p>
            </div>
          </div>

          <div className="flex flex-col items-start md:items-end gap-1.5">
            <VerificationBadge status={med.verificationStatus} />
            <span className="text-xs text-[#718096]">
              Workflow status: <strong className="text-[#142D4E]">{med.reviewAction}</strong>
            </span>
          </div>
        </div>

        {/* Verified Dosage Banner */}
        <div
          className={`rounded-2xl p-4 border ${
            med.dosageInstructions
              ? 'bg-[#E7F7F4]/60 border-[#13A89E]/25'
              : 'bg-[#8067D8]/8 border-[#8067D8]/25'
          }`}
        >
          <p className="text-xs font-bold uppercase tracking-wider text-[#142D4E] mb-1">
            Dosage Instructions (Prescription / Verified Source Only)
          </p>
          {med.dosageInstructions ? (
            <p className="text-sm font-medium text-[#182B3A]">{med.dosageInstructions}</p>
          ) : (
            <p className="text-sm text-[#5E45B8] flex items-center gap-2">
              <Info className="w-4 h-4 shrink-0" />
              No verified prescription dosage has been supplied. DoseWave never generates dosage instructions automatically.
            </p>
          )}
        </div>

        {/* Metadata Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-sm">
          {[
            { icon: FileText, label: 'Source of Information', value: med.source },
            { icon: Building2, label: 'Manufacturer (Sample)', value: med.manufacturer },
            { icon: Calendar, label: 'Expiry Date', value: med.expiryDate },
            { icon: UserCheck, label: 'Prescriber', value: med.prescriber },
            { icon: Pill, label: 'Category', value: med.category },
            { icon: Calendar, label: 'Last Updated', value: med.lastUpdated },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.label} className="rounded-xl bg-[#F5F8FA] border border-[#E5EDF1] p-4">
                <p className="text-xs text-[#718096] flex items-center gap-1.5">
                  <Icon className="w-3.5 h-3.5 text-[#13A89E]" />
                  {item.label}
                </p>
                <p className="text-sm font-bold text-[#142D4E] mt-1">{item.value}</p>
              </div>
            );
          })}
        </div>

        {/* Discrepancies Preview */}
        <div className="space-y-3">
          <h2 className="text-base font-bold text-[#142D4E]">
            Reconciliation Findings ({med.reconciliation.discrepancies.length})
          </h2>
          {med.reconciliation.discrepancies.length === 0 ? (
            <p className="text-sm text-[#239B70] bg-[#239B70]/10 border border-[#239B70]/25 rounded-xl p-4">
              No discrepancies detected across patient record, prescription extract, and sample reference registry.
            </p>
          ) : (
            <div className="space-y-2.5">
              {med.reconciliation.discrepancies.map((d) => (
                <div
                  key={d.id}
                  className="rounded-xl border border-[#D9535D]/25 bg-[#D9535D]/5 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                >
                  <div>
                    <p className="text-sm font-bold text-[#142D4E]">{d.title}</p>
                    <p className="text-xs text-[#718096] mt-0.5">{d.detail}</p>
                  </div>
                  <Link
                    to={`/dashboard/verification?medId=${med.id}`}
                    className="text-xs font-semibold text-[#087F78] hover:underline shrink-0"
                  >
                    Compare in Truth Center →
                  </Link>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </PageTransition>
  );
}
