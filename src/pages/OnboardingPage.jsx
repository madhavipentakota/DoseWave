import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { Check, ChevronLeft, ChevronRight, ShieldCheck, AlertCircle } from 'lucide-react';
import Logo from '../components/Logo';
import PageTransition from '../components/PageTransition';
import { useApp } from '../context/AppContext';

const STEPS = [
  { id: 1, title: 'Personal Info', desc: 'Basic contact details' },
  { id: 2, title: 'Health Profile', desc: 'Allergies & conditions' },
  { id: 3, title: 'Preferences', desc: 'Reminders & alerts' },
  { id: 4, title: 'Review', desc: 'Confirm prototype profile' },
];

export default function OnboardingPage() {
  const { user, completeOnboarding } = useApp();
  const navigate = useNavigate();
  const shouldReduceMotion = useReducedMotion();

  const [step, setStep] = useState(1);
  const [error, setError] = useState('');
  const [form, setForm] = useState({
    fullName: user.fullName || '',
    age: String(user.age || ''),
    gender: user.gender || '',
    email: user.email || '',
    phone: user.phone || '',
    allergiesText: user.allergies.join(', '),
    conditionsText: user.conditions.join(', '),
    emergencyName: user.emergencyContact?.name || '',
    emergencyPhone: user.emergencyContact?.phone || '',
    reminderLeadTime: user.preferences.reminderLeadTime,
    notificationMethod: user.preferences.notificationMethod,
  });

  const validateStep = () => {
    setError('');
    if (step === 1) {
      if (!form.fullName.trim()) return 'Full name is required.';
      if (!form.age || Number(form.age) < 1 || Number(form.age) > 120)
        return 'Please enter a valid age.';
      if (!form.email.includes('@')) return 'Please enter a valid email address.';
      if (!form.phone.trim()) return 'Please enter a phone number.';
    }
    return '';
  };

  const nextStep = () => {
    const err = validateStep();
    if (err) {
      setError(err);
      return;
    }
    setStep((s) => Math.min(4, s + 1));
  };

  const prevStep = () => {
    setError('');
    setStep((s) => Math.max(1, s - 1));
  };

  const handleFinish = () => {
    completeOnboarding({
      fullName: form.fullName.trim(),
      age: Number(form.age),
      gender: form.gender || 'Prefer not to say',
      email: form.email.trim(),
      phone: form.phone.trim(),
      allergies: form.allergiesText
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      conditions: form.conditionsText
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      emergencyContact: {
        name: form.emergencyName.trim() || 'Not provided',
        relation: 'Emergency Contact',
        phone: form.emergencyPhone.trim() || 'Not provided',
      },
      preferences: {
        reminderLeadTime: form.reminderLeadTime,
        notificationMethod: form.notificationMethod,
      },
    });
    navigate('/dashboard');
  };

  return (
    <PageTransition className="min-h-screen bg-[#F5F8FA] py-8 px-4 sm:px-6">
      <div className="max-w-3xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <Link to="/">
            <Logo />
          </Link>
          <Link to="/dashboard" className="text-xs font-semibold text-[#087F78] hover:underline">
            Skip to Demo Dashboard
          </Link>
        </div>

        {/* Progress Header */}
        <div className="dw-card p-5 sm:p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-xl font-bold text-[#142D4E]">Patient Onboarding</h1>
              <p className="text-xs text-[#718096]">
                Minimal prototype setup — optional fields are clearly marked.
              </p>
            </div>
            <span className="text-xs font-bold px-3 py-1 rounded-full bg-[#E7F7F4] text-[#087F78]">
              Step {step} of 4
            </span>
          </div>

          <div className="grid grid-cols-4 gap-2 sm:gap-4">
            {STEPS.map((s) => {
              const isDone = step > s.id;
              const isActive = step === s.id;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => s.id < step && setStep(s.id)}
                  className={`text-left p-2.5 rounded-xl border transition-colors ${
                    isActive
                      ? 'border-[#13A89E] bg-[#E7F7F4]/60'
                      : isDone
                      ? 'border-[#239B70]/30 bg-[#239B70]/8 cursor-pointer'
                      : 'border-[#E5EDF1] bg-white opacity-70 cursor-default'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <span
                      className={`h-5 w-5 rounded-full text-[11px] font-bold flex items-center justify-center shrink-0 ${
                        isDone
                          ? 'bg-[#239B70] text-white'
                          : isActive
                          ? 'bg-[#13A89E] text-white'
                          : 'bg-[#E5EDF1] text-[#718096]'
                      }`}
                    >
                      {isDone ? <Check className="w-3 h-3" /> : s.id}
                    </span>
                    <span className="text-xs font-bold text-[#142D4E] truncate">{s.title}</span>
                  </div>
                  <p className="hidden sm:block text-[11px] text-[#718096] mt-1 truncate">
                    {s.desc}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Step Body */}
        <motion.div
          key={step}
          initial={shouldReduceMotion ? false : { opacity: 0, x: 10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.22 }}
          className="dw-card p-6 sm:p-8 space-y-5"
        >
          {error && (
            <div className="rounded-xl bg-[#D9535D]/10 border border-[#D9535D]/30 px-4 py-3 text-xs font-medium text-[#B53741] flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {step === 1 && (
            <div className="space-y-4">
              <h2 className="text-lg font-bold text-[#142D4E]">Step 1: Personal Information</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label htmlFor="ob-name" className="block text-xs font-semibold text-[#142D4E] mb-1.5">
                    Full Name <span className="text-[#D9535D]">*</span>
                  </label>
                  <input
                    id="ob-name"
                    type="text"
                    value={form.fullName}
                    onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5EDF1] text-sm focus:outline-none focus:border-[#13A89E]"
                  />
                </div>
                <div>
                  <label htmlFor="ob-age" className="block text-xs font-semibold text-[#142D4E] mb-1.5">
                    Age <span className="text-[#D9535D]">*</span>
                  </label>
                  <input
                    id="ob-age"
                    type="number"
                    min="1"
                    max="120"
                    value={form.age}
                    onChange={(e) => setForm({ ...form, age: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5EDF1] text-sm focus:outline-none focus:border-[#13A89E]"
                  />
                </div>
                <div>
                  <label htmlFor="ob-gender" className="block text-xs font-semibold text-[#142D4E] mb-1.5">
                    Gender <span className="text-[#718096] font-normal">(Optional)</span>
                  </label>
                  <select
                    id="ob-gender"
                    value={form.gender}
                    onChange={(e) => setForm({ ...form, gender: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5EDF1] text-sm bg-white focus:outline-none focus:border-[#13A89E]"
                  >
                    <option value="Prefer not to say">Prefer not to say</option>
                    <option value="Female">Female</option>
                    <option value="Male">Male</option>
                    <option value="Non-binary">Non-binary</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="ob-email" className="block text-xs font-semibold text-[#142D4E] mb-1.5">
                    Email <span className="text-[#D9535D]">*</span>
                  </label>
                  <input
                    id="ob-email"
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5EDF1] text-sm focus:outline-none focus:border-[#13A89E]"
                  />
                </div>
                <div>
                  <label htmlFor="ob-phone" className="block text-xs font-semibold text-[#142D4E] mb-1.5">
                    Phone Number <span className="text-[#D9535D]">*</span>
                  </label>
                  <input
                    id="ob-phone"
                    type="tel"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5EDF1] text-sm focus:outline-none focus:border-[#13A89E]"
                  />
                </div>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4">
              <h2 className="text-lg font-bold text-[#142D4E]">Step 2: Health Profile</h2>
              <p className="text-xs text-[#718096]">
                Used locally in this prototype to demonstrate allergy cross-checks against added medicines.
              </p>
              <div>
                <label htmlFor="ob-allergies" className="block text-xs font-semibold text-[#142D4E] mb-1.5">
                  Known Allergies <span className="text-[#718096] font-normal">(Optional, comma-separated)</span>
                </label>
                <textarea
                  id="ob-allergies"
                  rows={2}
                  value={form.allergiesText}
                  onChange={(e) => setForm({ ...form, allergiesText: e.target.value })}
                  placeholder="e.g., Penicillin-class sensitivity"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5EDF1] text-sm focus:outline-none focus:border-[#13A89E]"
                />
              </div>
              <div>
                <label htmlFor="ob-conditions" className="block text-xs font-semibold text-[#142D4E] mb-1.5">
                  Existing Medical Conditions <span className="text-[#718096] font-normal">(Optional)</span>
                </label>
                <textarea
                  id="ob-conditions"
                  rows={2}
                  value={form.conditionsText}
                  onChange={(e) => setForm({ ...form, conditionsText: e.target.value })}
                  placeholder="e.g., Mild Hypertension, Type 2 Diabetes"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5EDF1] text-sm focus:outline-none focus:border-[#13A89E]"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="ob-em-name" className="block text-xs font-semibold text-[#142D4E] mb-1.5">
                    Emergency Contact Name <span className="text-[#718096] font-normal">(Optional)</span>
                  </label>
                  <input
                    id="ob-em-name"
                    type="text"
                    value={form.emergencyName}
                    onChange={(e) => setForm({ ...form, emergencyName: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5EDF1] text-sm focus:outline-none focus:border-[#13A89E]"
                  />
                </div>
                <div>
                  <label htmlFor="ob-em-phone" className="block text-xs font-semibold text-[#142D4E] mb-1.5">
                    Emergency Contact Phone <span className="text-[#718096] font-normal">(Optional)</span>
                  </label>
                  <input
                    id="ob-em-phone"
                    type="tel"
                    value={form.emergencyPhone}
                    onChange={(e) => setForm({ ...form, emergencyPhone: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5EDF1] text-sm focus:outline-none focus:border-[#13A89E]"
                  />
                </div>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-4">
              <h2 className="text-lg font-bold text-[#142D4E]">Step 3: Medication Preferences</h2>
              <div>
                <label htmlFor="ob-rem" className="block text-xs font-semibold text-[#142D4E] mb-1.5">
                  Reminder Lead Time (for verified prescription schedules)
                </label>
                <select
                  id="ob-rem"
                  value={form.reminderLeadTime}
                  onChange={(e) => setForm({ ...form, reminderLeadTime: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5EDF1] text-sm bg-white focus:outline-none focus:border-[#13A89E]"
                >
                  <option>At scheduled time</option>
                  <option>15 minutes before scheduled dose</option>
                  <option>30 minutes before scheduled dose</option>
                  <option>Reminders paused</option>
                </select>
              </div>
              <div>
                <label htmlFor="ob-notif" className="block text-xs font-semibold text-[#142D4E] mb-1.5">
                  Preferred Notification Method
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {[
                    'In-app & Email summary',
                    'In-app notifications only',
                    'SMS & In-app (Demo)',
                  ].map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setForm({ ...form, notificationMethod: opt })}
                      className={`p-3 rounded-xl border text-xs font-semibold text-left transition-colors ${
                        form.notificationMethod === opt
                          ? 'border-[#13A89E] bg-[#E7F7F4] text-[#087F78]'
                          : 'border-[#E5EDF1] bg-white text-[#142D4E] hover:bg-[#F5F8FA]'
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="space-y-4">
              <h2 className="text-lg font-bold text-[#142D4E]">Step 4: Review Your Information</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div className="rounded-xl bg-[#F5F8FA] border border-[#E5EDF1] p-4 space-y-1.5">
                  <p className="font-bold text-[#142D4E] text-sm mb-2">Personal Details</p>
                  <p><span className="text-[#718096]">Name:</span> {form.fullName}</p>
                  <p><span className="text-[#718096]">Age:</span> {form.age}</p>
                  <p><span className="text-[#718096]">Gender:</span> {form.gender || 'Prefer not to say'}</p>
                  <p><span className="text-[#718096]">Email:</span> {form.email}</p>
                  <p><span className="text-[#718096]">Phone:</span> {form.phone}</p>
                </div>
                <div className="rounded-xl bg-[#F5F8FA] border border-[#E5EDF1] p-4 space-y-1.5">
                  <p className="font-bold text-[#142D4E] text-sm mb-2">Health & Preferences</p>
                  <p><span className="text-[#718096]">Allergies:</span> {form.allergiesText || 'None listed'}</p>
                  <p><span className="text-[#718096]">Conditions:</span> {form.conditionsText || 'None listed'}</p>
                  <p><span className="text-[#718096]">Emergency:</span> {form.emergencyName || 'Optional'}</p>
                  <p><span className="text-[#718096]">Reminders:</span> {form.reminderLeadTime}</p>
                  <p><span className="text-[#718096]">Alerts via:</span> {form.notificationMethod}</p>
                </div>
              </div>
              <div className="rounded-xl bg-[#E7F7F4] border border-[#13A89E]/25 p-3.5 flex items-center gap-2.5 text-xs text-[#087F78]">
                <ShieldCheck className="w-4 h-4 shrink-0" />
                <span>All data remains local in your browser for this DoseWave prototype demonstration.</span>
              </div>
            </div>
          )}

          {/* Footer Buttons */}
          <div className="pt-4 border-t border-[#E5EDF1] flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={prevStep}
              disabled={step === 1}
              className="px-4 py-2.5 rounded-xl border border-[#E5EDF1] text-sm font-semibold text-[#142D4E] disabled:opacity-40 inline-flex items-center gap-1.5 hover:bg-[#F5F8FA] transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
              Back
            </button>

            {step < 4 ? (
              <button
                type="button"
                onClick={nextStep}
                className="px-5 py-2.5 rounded-xl bg-[#13A89E] hover:bg-[#087F78] text-white text-sm font-semibold inline-flex items-center gap-1.5 transition-colors"
              >
                Continue
                <ChevronRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                type="button"
                onClick={handleFinish}
                className="px-6 py-2.5 rounded-xl bg-[#142D4E] hover:bg-[#203F61] text-white text-sm font-semibold inline-flex items-center gap-2 transition-colors"
              >
                <Check className="w-4 h-4 text-[#13A89E]" />
                Complete & Open Dashboard
              </button>
            )}
          </div>
        </motion.div>
      </div>
    </PageTransition>
  );
}
