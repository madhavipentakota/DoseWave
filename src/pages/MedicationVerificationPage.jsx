import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ShieldCheck,
  AlertOctagon,
  AlertTriangle,
  CheckCircle2,
  User,
  FileText,
  Database,
  Eye,
  Stethoscope,
  UserCheck,
  BookOpen,
  Info,
  ArrowRight,
  GitMerge,
} from 'lucide-react';
import VerificationBadge from '../components/VerificationBadge';
import Modal from '../components/Modal';
import PageTransition from '../components/PageTransition';
import { useApp } from '../context/AppContext';

export default function MedicationVerificationPage() {
  const { medications, updateMedicationReviewAction } = useApp();
  const [searchParams, setSearchParams] = useSearchParams();
  const shouldReduceMotion = useReducedMotion();

  const initialMedId = searchParams.get('medId') || 'med-paracetamol';
  const [selectedId, setSelectedId] = useState(
    medications.some((m) => m.id === initialMedId) ? initialMedId : medications[0]?.id
  );
  const [modalMode, setModalMode] = useState(null); // 'details' | 'sources' | null

  useEffect(() => {
    const q = searchParams.get('medId');
    if (q && medications.some((m) => m.id === q)) {
      setSelectedId(q);
    }
  }, [searchParams, medications]);

  const selectedMed = medications.find((m) => m.id === selectedId) || medications[0];
  const rec = selectedMed.reconciliation;
  const hasMismatch = rec.discrepancies.length > 0;

  const handleSelectMed = (id) => {
    setSelectedId(id);
    setSearchParams({ medId: id });
  };

  return (
    <PageTransition className="space-y-6">
      {/* Header Banner */}
      <div className="dw-card p-6 bg-gradient-to-r from-[#142D4E] via-[#203F61] to-[#142D4E] text-white border-none">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-[#E7F7F4] text-xs font-semibold">
              <GitMerge className="w-3.5 h-3.5 text-[#13A89E]" />
              Core Research Module • Multi-Source Reconciliation
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
              Medication Truth Center
            </h1>
            <p className="text-sm text-white/80 max-w-2xl">
              Compare medicine information from multiple sources and identify discrepancies.
            </p>
          </div>

          <div className="rounded-xl bg-white/10 border border-white/15 px-4 py-3 text-xs max-w-sm">
            <p className="font-semibold text-[#E7F7F4]">Human-in-the-Loop Guarantee</p>
            <p className="text-white/75 mt-0.5 leading-relaxed">
              DoseWave never automatically picks a strength or alters a prescription. Conflicts require pharmacist or doctor confirmation.
            </p>
          </div>
        </div>

        {/* Visual Research Pipeline Bar */}
        <div className="mt-6 pt-5 border-t border-white/15 grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
          {[
            {
              step: '1. Source Ingestion',
              detail: 'Patient Entry + Prescription Extract + Reference Index',
            },
            {
              step: '2. Field-Level Reconciliation',
              detail: 'Compare strength, formulation, & completeness transparently',
            },
            {
              step: '3. Uncertainty & Escalation',
              detail: 'Separate extraction confidence from clinical safety review',
            },
          ].map((item) => (
            <div key={item.step} className="rounded-xl bg-white/8 px-3.5 py-2.5 border border-white/10">
              <p className="font-bold text-[#13A89E]">{item.step}</p>
              <p className="text-white/80 mt-0.5">{item.detail}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Medicine Selector Strip */}
      <div className="dw-card p-4">
        <div className="flex items-center justify-between mb-2.5">
          <p className="text-xs font-bold uppercase tracking-wider text-[#718096]">
            Select Medication Record to Reconcile
          </p>
          <span className="text-xs text-[#718096]">
            Default showcase: <strong className="text-[#142D4E]">Paracetamol</strong>
          </span>
        </div>
        <div className="flex flex-wrap gap-2">
          {medications.map((m) => {
            const active = m.id === selectedMed.id;
            const flagDot =
              m.verificationStatus === 'Verified'
                ? 'bg-[#239B70]'
                : m.verificationStatus === 'Conflicting Information'
                ? 'bg-[#D9535D]'
                : m.verificationStatus === 'Needs Review'
                ? 'bg-[#E6A23C]'
                : 'bg-[#8067D8]';
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => handleSelectMed(m.id)}
                className={`px-3.5 py-2 rounded-xl border text-xs font-semibold inline-flex items-center gap-2 transition-all ${
                  active
                    ? 'bg-[#142D4E] text-white border-[#142D4E] shadow-sm'
                    : 'bg-[#F5F8FA] text-[#142D4E] border-[#E5EDF1] hover:border-[#13A89E]'
                }`}
              >
                <span className={`h-2 w-2 rounded-full ${flagDot}`} />
                <span>{m.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Medicine Summary Bar */}
      <div className="dw-card p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2.5">
            <h2 className="text-xl font-bold text-[#142D4E]">{selectedMed.name}</h2>
            <VerificationBadge status={selectedMed.verificationStatus} />
          </div>
          <p className="text-xs text-[#718096] mt-1">
            Workflow Status: <strong className="text-[#142D4E]">{selectedMed.reviewAction}</strong> • Last updated {selectedMed.lastUpdated}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setModalMode('details')}
            className="px-3.5 py-2 rounded-xl border border-[#E5EDF1] bg-white hover:bg-[#F5F8FA] text-xs font-semibold text-[#142D4E] inline-flex items-center gap-1.5"
          >
            <Eye className="w-3.5 h-3.5 text-[#13A89E]" />
            Review Details
          </button>
          <button
            type="button"
            onClick={() =>
              updateMedicationReviewAction(selectedMed.id, 'Pharmacist Confirmation Requested')
            }
            className="px-3.5 py-2 rounded-xl bg-[#13A89E] hover:bg-[#087F78] text-white text-xs font-semibold inline-flex items-center gap-1.5 transition-colors"
          >
            <UserCheck className="w-3.5 h-3.5" />
            Confirm with Pharmacist
          </button>
          <button
            type="button"
            onClick={() =>
              updateMedicationReviewAction(selectedMed.id, 'Marked for Doctor Review')
            }
            className="px-3.5 py-2 rounded-xl bg-[#142D4E] hover:bg-[#203F61] text-white text-xs font-semibold inline-flex items-center gap-1.5 transition-colors"
          >
            <Stethoscope className="w-3.5 h-3.5 text-[#13A89E]" />
            Mark for Doctor Review
          </button>
          <button
            type="button"
            onClick={() => setModalMode('sources')}
            className="px-3.5 py-2 rounded-xl border border-[#E5EDF1] bg-[#F5F8FA] hover:bg-[#E5EDF1]/60 text-xs font-semibold text-[#203F61] inline-flex items-center gap-1.5"
          >
            <BookOpen className="w-3.5 h-3.5" />
            View Source Information
          </button>
        </div>
      </div>

      {/* THREE-COLUMN COMPARISON INTERFACE */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Column 1: Patient-provided */}
        <motion.div
          key={`${selectedMed.id}-patient`}
          initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="dw-card p-5 flex flex-col justify-between border-t-4 border-t-[#203F61]"
        >
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-2 text-sm font-bold text-[#142D4E]">
                <span className="h-8 w-8 rounded-xl bg-[#142D4E]/10 text-[#142D4E] flex items-center justify-center">
                  <User className="w-4 h-4" />
                </span>
                1. Patient-Provided Info
              </span>
              <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-[#F5F8FA] border border-[#E5EDF1] text-[#718096]">
                {rec.patientRecord.completeness}
              </span>
            </div>

            <div className="space-y-2.5 text-sm">
              <div className="rounded-xl bg-[#F5F8FA] p-3 border border-[#E5EDF1]">
                <p className="text-[11px] font-semibold text-[#718096]">Medicine Name</p>
                <p className="font-bold text-[#142D4E]">{rec.patientRecord.medicineName}</p>
              </div>
              <div
                className={`rounded-xl p-3 border ${
                  hasMismatch && rec.discrepancies.some((d) => d.field === 'Strength')
                    ? 'bg-[#D9535D]/8 border-[#D9535D]/35'
                    : 'bg-[#F5F8FA] border-[#E5EDF1]'
                }`}
              >
                <p className="text-[11px] font-semibold text-[#718096]">Strength</p>
                <p className="font-bold text-[#142D4E]">{rec.patientRecord.strength}</p>
              </div>
              <div
                className={`rounded-xl p-3 border ${
                  hasMismatch && rec.discrepancies.some((d) => d.field === 'Formulation')
                    ? 'bg-[#E6A23C]/10 border-[#E6A23C]/35'
                    : 'bg-[#F5F8FA] border-[#E5EDF1]'
                }`}
              >
                <p className="text-[11px] font-semibold text-[#718096]">Formulation</p>
                <p className="font-bold text-[#142D4E]">{rec.patientRecord.formulation}</p>
              </div>
              <div className="rounded-xl bg-[#F5F8FA] p-3 border border-[#E5EDF1]">
                <p className="text-[11px] font-semibold text-[#718096]">Reported Frequency</p>
                <p className="text-xs font-medium text-[#182B3A] mt-0.5">
                  {rec.patientRecord.frequency}
                </p>
              </div>
            </div>
          </div>

          <p className="mt-4 pt-3 border-t border-[#E5EDF1] text-[11px] text-[#718096]">
            Source: {rec.patientRecord.sourceLabel}
          </p>
        </motion.div>

        {/* Column 2: Prescription-extracted */}
        <motion.div
          key={`${selectedMed.id}-rx`}
          initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          className="dw-card p-5 flex flex-col justify-between border-t-4 border-t-[#13A89E]"
        >
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-2 text-sm font-bold text-[#142D4E]">
                <span className="h-8 w-8 rounded-xl bg-[#E7F7F4] text-[#087F78] flex items-center justify-center">
                  <FileText className="w-4 h-4" />
                </span>
                2. Prescription-Extracted
              </span>
              <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-[#E7F7F4] text-[#087F78]">
                {rec.prescriptionRecord.completeness}
              </span>
            </div>

            <div className="space-y-2.5 text-sm">
              <div className="rounded-xl bg-[#F5F8FA] p-3 border border-[#E5EDF1]">
                <p className="text-[11px] font-semibold text-[#718096]">Medicine Name</p>
                <p className="font-bold text-[#142D4E]">{rec.prescriptionRecord.medicineName}</p>
              </div>
              <div
                className={`rounded-xl p-3 border ${
                  hasMismatch && rec.discrepancies.some((d) => d.field === 'Strength')
                    ? 'bg-[#D9535D]/8 border-[#D9535D]/35'
                    : 'bg-[#F5F8FA] border-[#E5EDF1]'
                }`}
              >
                <div className="flex items-center justify-between">
                  <p className="text-[11px] font-semibold text-[#718096]">Strength</p>
                  {hasMismatch && rec.discrepancies.some((d) => d.field === 'Strength') && (
                    <span className="text-[10px] font-bold text-[#B53741]">MISMATCH</span>
                  )}
                </div>
                <p className="font-bold text-[#142D4E]">{rec.prescriptionRecord.strength}</p>
              </div>
              <div
                className={`rounded-xl p-3 border ${
                  hasMismatch && rec.discrepancies.some((d) => d.field === 'Formulation')
                    ? 'bg-[#E6A23C]/10 border-[#E6A23C]/35'
                    : 'bg-[#F5F8FA] border-[#E5EDF1]'
                }`}
              >
                <div className="flex items-center justify-between">
                  <p className="text-[11px] font-semibold text-[#718096]">Formulation</p>
                  {hasMismatch && rec.discrepancies.some((d) => d.field === 'Formulation') && (
                    <span className="text-[10px] font-bold text-[#A66E14]">CONFIRM</span>
                  )}
                </div>
                <p className="font-bold text-[#142D4E]">{rec.prescriptionRecord.formulation}</p>
              </div>
              <div className="rounded-xl bg-[#F5F8FA] p-3 border border-[#E5EDF1]">
                <p className="text-[11px] font-semibold text-[#718096]">Prescribed Dosage</p>
                <p className="text-xs font-medium text-[#182B3A] mt-0.5">
                  {rec.prescriptionRecord.dosage}
                </p>
              </div>
            </div>
          </div>

          <p className="mt-4 pt-3 border-t border-[#E5EDF1] text-[11px] text-[#718096]">
            Source: {rec.prescriptionRecord.sourceLabel}
          </p>
        </motion.div>

        {/* Column 3: Trusted Reference */}
        <motion.div
          key={`${selectedMed.id}-ref`}
          initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="dw-card p-5 flex flex-col justify-between border-t-4 border-t-[#8067D8]"
        >
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-2 text-sm font-bold text-[#142D4E]">
                <span className="h-8 w-8 rounded-xl bg-[#8067D8]/12 text-[#8067D8] flex items-center justify-center">
                  <Database className="w-4 h-4" />
                </span>
                3. Reference Information
              </span>
              <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-[#8067D8]/12 text-[#5E45B8]">
                {rec.referenceRecord.completeness}
              </span>
            </div>

            <div className="space-y-2.5 text-sm">
              <div className="rounded-xl bg-[#F5F8FA] p-3 border border-[#E5EDF1]">
                <p className="text-[11px] font-semibold text-[#718096]">Reference Name</p>
                <p className="font-bold text-[#142D4E]">{rec.referenceRecord.medicineName}</p>
              </div>
              <div
                className={`rounded-xl p-3 border ${
                  rec.referenceRecord.strength.toLowerCase().includes('not confirmed')
                    ? 'bg-[#E6A23C]/10 border-[#E6A23C]/35'
                    : 'bg-[#F5F8FA] border-[#E5EDF1]'
                }`}
              >
                <p className="text-[11px] font-semibold text-[#718096]">Strength Match</p>
                <p className="font-bold text-[#142D4E]">{rec.referenceRecord.strength}</p>
              </div>
              <div className="rounded-xl bg-[#F5F8FA] p-3 border border-[#E5EDF1]">
                <p className="text-[11px] font-semibold text-[#718096]">Reference Formulations</p>
                <p className="font-bold text-[#142D4E]">{rec.referenceRecord.formulation}</p>
              </div>
              <div className="rounded-xl bg-[#F5F8FA] p-3 border border-[#E5EDF1]">
                <p className="text-[11px] font-semibold text-[#718096]">Reference Note</p>
                <p className="text-xs font-medium text-[#182B3A] mt-0.5">
                  {rec.referenceRecord.dosage}
                </p>
              </div>
            </div>
          </div>

          <p className="mt-4 pt-3 border-t border-[#E5EDF1] text-[11px] text-[#718096]">
            Source: {rec.referenceRecord.sourceLabel}
          </p>
        </motion.div>
      </div>

      {/* DISCREPANCIES & UNCERTAINTY PANEL */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Detected Discrepancies */}
        <div className="lg:col-span-6 dw-card p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-[#142D4E]">
              Detected Discrepancies & Flags
            </h3>
            <span className="text-xs font-semibold text-[#718096]">
              {rec.discrepancies.length} item(s)
            </span>
          </div>

          {rec.discrepancies.length === 0 ? (
            <div className="rounded-xl bg-[#239B70]/10 border border-[#239B70]/25 p-4 flex items-start gap-3 text-sm text-[#1A7B58]">
              <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" />
              <div>
                <p className="font-bold">All three sources are aligned</p>
                <p className="text-xs mt-0.5">
                  No strength, formulation, or missing-source discrepancies detected in this sample record.
                </p>
              </div>
            </div>
          ) : (
            <div className="space-y-3">
              {rec.discrepancies.map((d) => {
                const isHigh = d.severity === 'high';
                return (
                  <div
                    key={d.id}
                    className={`rounded-xl p-4 border flex items-start gap-3 ${
                      isHigh
                        ? 'bg-[#D9535D]/8 border-[#D9535D]/30'
                        : 'bg-[#E6A23C]/10 border-[#E6A23C]/30'
                    }`}
                  >
                    {isHigh ? (
                      <AlertOctagon className="w-5 h-5 text-[#D9535D] shrink-0 mt-0.5" />
                    ) : (
                      <AlertTriangle className="w-5 h-5 text-[#A66E14] shrink-0 mt-0.5" />
                    )}
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold uppercase tracking-wide text-[#142D4E]">
                          {d.field}
                        </span>
                        <span
                          className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                            isHigh
                              ? 'bg-[#D9535D] text-white'
                              : 'bg-[#E6A23C] text-white'
                          }`}
                        >
                          {isHigh ? 'High Attention' : 'Needs Confirmation'}
                        </span>
                      </div>
                      <p className="text-sm font-bold text-[#142D4E] mt-1">{d.title}</p>
                      <p className="text-xs text-[#182B3A] mt-0.5 leading-relaxed">{d.detail}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Uncertainty Panel */}
        <div className="lg:col-span-6 dw-card p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-[#142D4E]">
              Uncertainty & Confidence Panel
            </h3>
            <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-[#8067D8]/12 text-[#5E45B8]">
              Transparency Metric
            </span>
          </div>

          <div className="rounded-xl bg-[#8067D8]/8 border border-[#8067D8]/25 p-3.5 text-xs text-[#5E45B8] flex items-start gap-2.5">
            <Info className="w-4 h-4 shrink-0 mt-0.5 text-[#8067D8]" />
            <span>
              <strong>Important Distinction:</strong> Extraction confidence measures OCR text clarity and record matching—it is <strong>never</strong> a probability that a medication is clinically safe.
            </span>
          </div>

          {/* Animated Extraction Confidence */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-[#142D4E]">
                Extraction / Label Matching Confidence (Simulated)
              </span>
              <span className="font-bold text-[#8067D8]">{rec.uncertainty.extractionConfidence}%</span>
            </div>
            <div className="h-2.5 w-full rounded-full bg-[#E5EDF1] overflow-hidden">
              <motion.div
                initial={shouldReduceMotion ? false : { width: 0 }}
                animate={{ width: `${rec.uncertainty.extractionConfidence}%` }}
                transition={{ duration: 0.7, ease: 'easeOut' }}
                className="h-full rounded-full bg-[#8067D8]"
              />
            </div>
            <p className="text-[11px] text-[#718096]">{rec.uncertainty.extractionNote}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div className="rounded-xl bg-[#F5F8FA] border border-[#E5EDF1] p-3">
              <p className="text-[#718096] font-semibold">Source Availability</p>
              <p className="text-[#142D4E] font-bold mt-1">{rec.uncertainty.sourceAvailability}</p>
            </div>
            <div className="rounded-xl bg-[#F5F8FA] border border-[#E5EDF1] p-3">
              <p className="text-[#718096] font-semibold">Match Status</p>
              <p className="text-[#142D4E] font-bold mt-1">{rec.uncertainty.matchStatus}</p>
            </div>
          </div>

          <div className="rounded-xl bg-[#F5F8FA] border border-[#E5EDF1] p-3.5 text-xs">
            <p className="font-bold text-[#142D4E] mb-1.5">Missing Information</p>
            {rec.uncertainty.missingInformation.length === 0 ? (
              <p className="text-[#239B70] font-medium">No missing fields flagged.</p>
            ) : (
              <ul className="space-y-1 text-[#718096] list-disc list-inside">
                {rec.uncertainty.missingInformation.map((m, idx) => (
                  <li key={idx}>{m}</li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>

      {/* Review Details / Source Information Modal */}
      <Modal
        isOpen={Boolean(modalMode)}
        onClose={() => setModalMode(null)}
        title={
          modalMode === 'details'
            ? `${selectedMed.name} — Reconciliation Summary`
            : `${selectedMed.name} — Source Provenance`
        }
        subtitle="Sample prototype verification audit log"
        footer={
          <button
            type="button"
            onClick={() => setModalMode(null)}
            className="px-4 py-2 rounded-xl bg-[#142D4E] text-white text-xs font-semibold"
          >
            Close
          </button>
        }
      >
        {modalMode === 'details' ? (
          <div className="space-y-4 text-sm">
            <p className="text-[#182B3A] leading-relaxed">
              DoseWave preserves all three source columns independently so neither patient memory nor automated OCR overrides an authorized clinical instruction.
            </p>
            <div className="rounded-xl bg-[#F5F8FA] border border-[#E5EDF1] p-4 space-y-2 text-xs">
              <p><strong>Current Workflow Action:</strong> {selectedMed.reviewAction}</p>
              <p><strong>Prescriber:</strong> {selectedMed.prescriber}</p>
              <p><strong>Dosage Rule:</strong> {selectedMed.dosageInstructions || 'Omitted until verified Rx attached'}</p>
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => {
                  updateMedicationReviewAction(selectedMed.id, 'Pharmacist Confirmation Requested');
                  setModalMode(null);
                }}
                className="px-4 py-2 rounded-xl bg-[#13A89E] text-white text-xs font-semibold inline-flex items-center gap-1.5"
              >
                Request Pharmacist Confirmation <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-3 text-xs">
            <div className="rounded-xl border border-[#E5EDF1] p-3.5">
              <p className="font-bold text-[#142D4E]">1. Patient Record Source</p>
              <p className="text-[#718096] mt-0.5">{rec.patientRecord.sourceLabel}</p>
            </div>
            <div className="rounded-xl border border-[#E5EDF1] p-3.5">
              <p className="font-bold text-[#142D4E]">2. Prescription Source</p>
              <p className="text-[#718096] mt-0.5">{rec.prescriptionRecord.sourceLabel}</p>
            </div>
            <div className="rounded-xl border border-[#E5EDF1] p-3.5">
              <p className="font-bold text-[#142D4E]">3. Reference Registry Source</p>
              <p className="text-[#718096] mt-0.5">{rec.referenceRecord.sourceLabel}</p>
            </div>
          </div>
        )}
      </Modal>
    </PageTransition>
  );
}
