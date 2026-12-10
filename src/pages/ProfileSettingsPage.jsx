import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { User, HeartPulse, Bell, Lock, LogOut, Save, Check } from 'lucide-react';
import PageTransition from '../components/PageTransition';
import { useApp } from '../context/AppContext';

function ToggleSwitch({ checked, onChange, label, description }) {
  const shouldReduceMotion = useReducedMotion();
  return (
    <div className="flex items-center justify-between gap-4 py-3 border-b border-[#E5EDF1] last:border-none">
      <div>
        <p className="text-sm font-semibold text-[#142D4E]">{label}</p>
        {description && <p className="text-xs text-[#718096]">{description}</p>}
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors ${
          checked ? 'bg-[#13A89E]' : 'bg-[#CBD8E1]'
        }`}
      >
        <motion.span
          layout={!shouldReduceMotion}
          transition={{ type: 'spring', stiffness: 500, damping: 32 }}
          className={`pointer-events-none inline-block h-5 w-5 rounded-full bg-white shadow transform ${
            checked ? 'translate-x-5' : 'translate-x-0'
          }`}
        />
      </button>
    </div>
  );
}

export default function ProfileSettingsPage({ defaultSection = 'profile' }) {
  const { user, updateUserProfile, signOut } = useApp();
  const navigate = useNavigate();

  const [tab, setTab] = useState(defaultSection);
  const [form, setForm] = useState({
    fullName: user.fullName,
    age: user.age,
    gender: user.gender,
    email: user.email,
    phone: user.phone,
    allergiesText: user.allergies.join(', '),
    conditionsText: user.conditions.join(', '),
    reminderLeadTime: user.preferences.reminderLeadTime,
    notificationMethod: user.preferences.notificationMethod,
    quietHours: user.preferences.quietHours,
    shareWithCaregiver: user.preferences.shareWithCaregiver,
    analyticsOptIn: user.preferences.analyticsOptIn,
  });
  const [savedFlag, setSavedFlag] = useState(false);

  const handleSave = (e) => {
    e.preventDefault();
    updateUserProfile({
      fullName: form.fullName,
      age: Number(form.age),
      gender: form.gender,
      email: form.email,
      phone: form.phone,
      allergies: form.allergiesText
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      conditions: form.conditionsText
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      preferences: {
        ...user.preferences,
        reminderLeadTime: form.reminderLeadTime,
        notificationMethod: form.notificationMethod,
        quietHours: form.quietHours,
        shareWithCaregiver: form.shareWithCaregiver,
        analyticsOptIn: form.analyticsOptIn,
      },
    });
    setSavedFlag(true);
    setTimeout(() => setSavedFlag(false), 2000);
  };

  return (
    <PageTransition className="space-y-6 max-w-4xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#142D4E]">Profile & Settings</h1>
          <p className="text-sm text-[#718096]">
            Manage your personal health profile, allergy list, notification preferences, and privacy settings.
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            signOut();
            navigate('/login');
          }}
          className="px-4 py-2 rounded-xl border border-[#D9535D]/30 bg-[#D9535D]/8 hover:bg-[#D9535D]/15 text-[#B53741] text-xs font-semibold inline-flex items-center gap-2 w-fit transition-colors"
        >
          <LogOut className="w-4 h-4" />
          Logout
        </button>
      </div>

      {/* Section Tabs */}
      <div className="flex flex-wrap gap-2">
        {[
          { id: 'profile', label: 'Personal & Health Profile', icon: User },
          { id: 'notifications', label: 'Notifications & Preferences', icon: Bell },
          { id: 'privacy', label: 'Privacy & Account', icon: Lock },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold inline-flex items-center gap-2 border transition-colors ${
                tab === item.id
                  ? 'bg-[#142D4E] text-white border-[#142D4E]'
                  : 'bg-white text-[#142D4E] border-[#E5EDF1] hover:border-[#13A89E]'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              {item.label}
            </button>
          );
        })}
      </div>

      <form onSubmit={handleSave} className="dw-card p-6 space-y-6">
        {tab === 'profile' && (
          <div className="space-y-5">
            <h2 className="text-base font-bold text-[#142D4E] flex items-center gap-2">
              <HeartPulse className="w-4 h-4 text-[#13A89E]" />
              Personal & Health Details (Editable Sample)
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="prof-name" className="block text-xs font-semibold text-[#142D4E] mb-1.5">
                  Full Name
                </label>
                <input
                  id="prof-name"
                  type="text"
                  value={form.fullName}
                  onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5EDF1] text-sm focus:outline-none focus:border-[#13A89E]"
                />
              </div>
              <div>
                <label htmlFor="prof-age" className="block text-xs font-semibold text-[#142D4E] mb-1.5">
                  Age
                </label>
                <input
                  id="prof-age"
                  type="number"
                  value={form.age}
                  onChange={(e) => setForm({ ...form, age: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5EDF1] text-sm focus:outline-none focus:border-[#13A89E]"
                />
              </div>
              <div>
                <label htmlFor="prof-email" className="block text-xs font-semibold text-[#142D4E] mb-1.5">
                  Email
                </label>
                <input
                  id="prof-email"
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5EDF1] text-sm focus:outline-none focus:border-[#13A89E]"
                />
              </div>
              <div>
                <label htmlFor="prof-phone" className="block text-xs font-semibold text-[#142D4E] mb-1.5">
                  Phone Number
                </label>
                <input
                  id="prof-phone"
                  type="text"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5EDF1] text-sm focus:outline-none focus:border-[#13A89E]"
                />
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="prof-allergies" className="block text-xs font-semibold text-[#142D4E] mb-1.5">
                  Known Allergies (comma-separated)
                </label>
                <textarea
                  id="prof-allergies"
                  rows={2}
                  value={form.allergiesText}
                  onChange={(e) => setForm({ ...form, allergiesText: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5EDF1] text-sm focus:outline-none focus:border-[#13A89E]"
                />
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="prof-cond" className="block text-xs font-semibold text-[#142D4E] mb-1.5">
                  Existing Conditions (comma-separated)
                </label>
                <textarea
                  id="prof-cond"
                  rows={2}
                  value={form.conditionsText}
                  onChange={(e) => setForm({ ...form, conditionsText: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5EDF1] text-sm focus:outline-none focus:border-[#13A89E]"
                />
              </div>
            </div>
          </div>
        )}

        {tab === 'notifications' && (
          <div className="space-y-4">
            <h2 className="text-base font-bold text-[#142D4E]">
              Medication & Notification Preferences
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="set-rem" className="block text-xs font-semibold text-[#142D4E] mb-1.5">
                  Reminder Lead Time
                </label>
                <select
                  id="set-rem"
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
                <label htmlFor="set-notif" className="block text-xs font-semibold text-[#142D4E] mb-1.5">
                  Notification Channel
                </label>
                <select
                  id="set-notif"
                  value={form.notificationMethod}
                  onChange={(e) => setForm({ ...form, notificationMethod: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5EDF1] text-sm bg-white focus:outline-none focus:border-[#13A89E]"
                >
                  <option>In-app & Email summary</option>
                  <option>In-app notifications only</option>
                  <option>SMS & In-app (Demo)</option>
                </select>
              </div>
            </div>
            <div>
              <label htmlFor="set-quiet" className="block text-xs font-semibold text-[#142D4E] mb-1.5">
                Quiet Hours (Non-Critical Reminders)
              </label>
              <input
                id="set-quiet"
                type="text"
                value={form.quietHours}
                onChange={(e) => setForm({ ...form, quietHours: e.target.value })}
                className="w-full max-w-sm px-3.5 py-2.5 rounded-xl border border-[#E5EDF1] text-sm focus:outline-none focus:border-[#13A89E]"
              />
            </div>
          </div>
        )}

        {tab === 'privacy' && (
          <div className="space-y-2">
            <h2 className="text-base font-bold text-[#142D4E] mb-2">
              Privacy & Account Settings
            </h2>
            <ToggleSwitch
              checked={form.shareWithCaregiver}
              onChange={(val) => setForm({ ...form, shareWithCaregiver: val })}
              label="Share Medication Summary with Emergency Contact"
              description="Allows exporting a read-only summary for a designated caregiver (prototype setting)."
            />
            <ToggleSwitch
              checked={form.analyticsOptIn}
              onChange={(val) => setForm({ ...form, analyticsOptIn: val })}
              label="De-identified Research Metrics"
              description="Opt into anonymized discrepancy-type statistics for academic evaluation."
            />
            <div className="pt-3 text-xs text-[#718096]">
              Account ID: <code className="text-[#142D4E]">{user.id}</code> • Stored locally in browser state.
            </div>
          </div>
        )}

        <div className="pt-4 border-t border-[#E5EDF1] flex items-center justify-end gap-3">
          <button
            type="submit"
            className="px-5 py-2.5 rounded-xl bg-[#13A89E] hover:bg-[#087F78] text-white text-sm font-semibold inline-flex items-center gap-2 transition-colors shadow-sm"
          >
            {savedFlag ? <Check className="w-4 h-4" /> : <Save className="w-4 h-4" />}
            <span>{savedFlag ? 'Saved' : 'Save Changes'}</span>
          </button>
        </div>
      </form>
    </PageTransition>
  );
}
