import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Edit3,
  FileUp,
  ScanLine,
  ShieldCheck,
  Info,
  AlertCircle,
  CheckCircle2,
} from 'lucide-react';
import UploadBox from '../components/UploadBox';
import PageTransition from '../components/PageTransition';
import { useApp } from '../context/AppContext';
import { SIMULATED_OCR_PRESETS } from '../data/mockData';

const METHODS = [
  { id: 'manual', label: 'Manual Entry', icon: Edit3 },
  { id: 'prescription', label: 'Upload Prescription', icon: FileUp },
  { id: 'package', label: 'Scan Medicine Package', icon: ScanLine },
];

export default function AddMedicationPage() {
  const { addMedication } = useApp();
  const navigate = useNavigate();

  const [method, setMethod] = useState('package');
  const [isScanning, setIsScanning] = useState(false);
  const [selectedFileName, setSelectedFileName] = useState('');
  const [scanSimulated, setScanSimulated] = useState(false);
  const [formError, setFormError] = useState('');

  const [form, setForm] = useState({
    name: '',
    strength: '',
    formulation: 'Tablet',
    manufacturer: '',
    expiryDate: '',
    dosageInstructions: '',
    frequency: '',
    confidence: 85,
  });

  const runSimulatedScan = (fileName) => {
    setSelectedFileName(fileName);
    setIsScanning(true);
    setFormError('');

    const preset =
      method === 'prescription'
        ? SIMULATED_OCR_PRESETS.prescription
        : SIMULATED_OCR_PRESETS.package;

    setTimeout(() => {
      setIsScanning(false);
      setScanSimulated(true);
      setForm({
        name: preset.medicineName,
        strength: preset.strength,
        formulation: preset.formulation,
        manufacturer: preset.manufacturer,
        expiryDate: preset.expiryDate,
        dosageInstructions: preset.dosageInstructions,
        frequency: preset.frequency,
        confidence: preset.confidence,
      });
    }, 1400);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormError('');

    if (!form.name.trim()) {
      setFormError('Medicine name is required.');
      return;
    }
    if (!form.strength.trim()) {
      setFormError('Medicine strength is required (e.g., 500 mg).');
      return;
    }

    const created = addMedication({
      ...form,
      method,
      source:
        method === 'prescription'
          ? 'Simulated Prescription OCR Extract'
          : method === 'package'
          ? 'Simulated Package Scan'
          : 'Manual Patient Entry',
    });

    navigate(`/dashboard/verification?medId=${created.id}`);
  };

  return (
    <PageTransition className="space-y-6 max-w-4xl">
      <div>
        <h1 className="text-2xl font-bold text-[#142D4E]">Add Medication</h1>
        <p className="text-sm text-[#718096]">
          Enter a medicine manually, upload a prescription, or simulate scanning a medicine package.
        </p>
      </div>

      {/* Prototype Simulation Notice */}
      <div className="rounded-2xl bg-[#E7F7F4] border border-[#13A89E]/25 px-4 py-3.5 flex items-start gap-3 text-xs text-[#087F78]">
        <Info className="w-4 h-4 shrink-0 mt-0.5" />
        <p className="leading-relaxed">
          <strong>Frontend Prototype Notice:</strong> Upload and scanning workflows display clearly labelled <strong>simulated processing results</strong>. Real OCR, live drug registry lookups, and clinical verification require backend integration.
        </p>
      </div>

      {/* Method Selector */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {METHODS.map((m) => {
          const Icon = m.icon;
          const active = method === m.id;
          return (
            <button
              key={m.id}
              type="button"
              onClick={() => {
                setMethod(m.id);
                setScanSimulated(false);
                setSelectedFileName('');
                setFormError('');
              }}
              className={`p-4 rounded-2xl border text-left transition-all flex items-center gap-3 ${
                active
                  ? 'bg-[#142D4E] text-white border-[#142D4E] shadow-sm'
                  : 'bg-white text-[#142D4E] border-[#E5EDF1] hover:border-[#13A89E]'
              }`}
            >
              <div
                className={`h-10 w-10 rounded-xl flex items-center justify-center shrink-0 ${
                  active ? 'bg-[#13A89E] text-white' : 'bg-[#F5F8FA] text-[#087F78]'
                }`}
              >
                <Icon className="w-5 h-5" />
              </div>
              <span className="text-sm font-bold">{m.label}</span>
            </button>
          );
        })}
      </div>

      {/* Upload / Scan Box */}
      {(method === 'prescription' || method === 'package') && (
        <div className="dw-card p-5 sm:p-6 space-y-4">
          <UploadBox
            mode={method}
            isScanning={isScanning}
            selectedFileName={selectedFileName}
            onSimulatedScan={runSimulatedScan}
          />

          {scanSimulated && (
            <div className="rounded-xl bg-[#239B70]/10 border border-[#239B70]/25 px-4 py-3 flex items-center justify-between gap-2 text-xs text-[#1A7B58]">
              <span className="flex items-center gap-2 font-semibold">
                <CheckCircle2 className="w-4 h-4" />
                Simulated extracted sample fields populated below (OCR legibility: {form.confidence}% — simulated)
              </span>
            </div>
          )}
        </div>
      )}

      {/* Structured Form */}
      <form onSubmit={handleSubmit} className="dw-card p-6 space-y-5">
        <div className="flex items-center justify-between border-b border-[#E5EDF1] pb-3">
          <h2 className="text-base font-bold text-[#142D4E]">
            {method === 'manual' ? 'Medicine Details' : 'Extracted Sample Fields (Editable)'}
          </h2>
          <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-[#F5F8FA] border border-[#E5EDF1] text-[#718096]">
            Review before verifying
          </span>
        </div>

        {formError && (
          <div className="rounded-xl bg-[#D9535D]/10 border border-[#D9535D]/30 px-4 py-3 text-xs font-medium text-[#B53741] flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{formError}</span>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="add-name" className="block text-xs font-semibold text-[#142D4E] mb-1.5">
              Medicine Name <span className="text-[#D9535D]">*</span>
            </label>
            <input
              id="add-name"
              type="text"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="e.g., Paracetamol"
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5EDF1] text-sm focus:outline-none focus:border-[#13A89E]"
            />
          </div>

          <div>
            <label htmlFor="add-strength" className="block text-xs font-semibold text-[#142D4E] mb-1.5">
              Strength <span className="text-[#D9535D]">*</span>
            </label>
            <input
              id="add-strength"
              type="text"
              value={form.strength}
              onChange={(e) => setForm({ ...form, strength: e.target.value })}
              placeholder="e.g., 500 mg"
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5EDF1] text-sm focus:outline-none focus:border-[#13A89E]"
            />
          </div>

          <div>
            <label htmlFor="add-form" className="block text-xs font-semibold text-[#142D4E] mb-1.5">
              Formulation
            </label>
            <select
              id="add-form"
              value={form.formulation}
              onChange={(e) => setForm({ ...form, formulation: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5EDF1] text-sm bg-white focus:outline-none focus:border-[#13A89E]"
            >
              <option>Tablet</option>
              <option>Extended-Release Tablet</option>
              <option>Film-Coated Tablet</option>
              <option>Gastro-Resistant Tablet</option>
              <option>Capsule</option>
              <option>Syrup / Suspension</option>
              <option>Inhaler</option>
            </select>
          </div>

          <div>
            <label htmlFor="add-mfg" className="block text-xs font-semibold text-[#142D4E] mb-1.5">
              Manufacturer <span className="text-[#718096] font-normal">(When available)</span>
            </label>
            <input
              id="add-mfg"
              type="text"
              value={form.manufacturer}
              onChange={(e) => setForm({ ...form, manufacturer: e.target.value })}
              placeholder="e.g., Sample Pharma Labs"
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5EDF1] text-sm focus:outline-none focus:border-[#13A89E]"
            />
          </div>

          <div>
            <label htmlFor="add-exp" className="block text-xs font-semibold text-[#142D4E] mb-1.5">
              Expiry Date <span className="text-[#718096] font-normal">(When available)</span>
            </label>
            <input
              id="add-exp"
              type="text"
              value={form.expiryDate}
              onChange={(e) => setForm({ ...form, expiryDate: e.target.value })}
              placeholder="YYYY-MM"
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5EDF1] text-sm focus:outline-none focus:border-[#13A89E]"
            />
          </div>

          <div>
            <label htmlFor="add-freq" className="block text-xs font-semibold text-[#142D4E] mb-1.5">
              Frequency <span className="text-[#718096] font-normal">(When available)</span>
            </label>
            <input
              id="add-freq"
              type="text"
              value={form.frequency}
              onChange={(e) => setForm({ ...form, frequency: e.target.value })}
              placeholder="e.g., Once daily after breakfast"
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5EDF1] text-sm focus:outline-none focus:border-[#13A89E]"
            />
          </div>

          <div className="sm:col-span-2">
            <label htmlFor="add-dosage" className="block text-xs font-semibold text-[#142D4E] mb-1.5">
              Dosage Information{' '}
              <span className="text-[#718096] font-normal">
                (Enter only if printed on prescription or verified source)
              </span>
            </label>
            <textarea
              id="add-dosage"
              rows={2}
              value={form.dosageInstructions}
              onChange={(e) => setForm({ ...form, dosageInstructions: e.target.value })}
              placeholder="Leave blank if prescription is not available yet..."
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5EDF1] text-sm focus:outline-none focus:border-[#13A89E]"
            />
          </div>
        </div>

        <div className="pt-2 flex flex-wrap items-center justify-end gap-3">
          <button
            type="button"
            onClick={() => navigate('/dashboard/medications')}
            className="px-4 py-2.5 rounded-xl border border-[#E5EDF1] text-sm font-semibold text-[#142D4E] hover:bg-[#F5F8FA]"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-5 py-2.5 rounded-xl bg-[#13A89E] hover:bg-[#087F78] text-white text-sm font-semibold inline-flex items-center gap-2 transition-colors shadow-sm"
          >
            <ShieldCheck className="w-4 h-4" />
            Verify Medicine Information
          </button>
        </div>
      </form>
    </PageTransition>
  );
}
