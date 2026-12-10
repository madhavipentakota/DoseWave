import React, { createContext, useContext, useState, useCallback } from 'react';
import {
  INITIAL_USER,
  INITIAL_MEDICATIONS,
  INITIAL_SCHEDULE,
  INITIAL_ALERTS,
  AI_SAMPLE_RESPONSES,
} from '../data/mockData';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [onboardingCompleted, setOnboardingCompleted] = useState(false);
  const [user, setUser] = useState(INITIAL_USER);
  const [medications, setMedications] = useState(INITIAL_MEDICATIONS);
  const [schedule, setSchedule] = useState(INITIAL_SCHEDULE);
  const [alerts, setAlerts] = useState(INITIAL_ALERTS);
  const [globalSearch, setGlobalSearch] = useState('');
  const [toasts, setToasts] = useState([]);
  const [chatHistory, setChatHistory] = useState([
    {
      id: 'msg-welcome',
      role: 'assistant',
      text: 'Hello! I am the DoseWave Informational Assistant. I can help translate your medication records, alerts, and prescription labels into plain language. Remember, I provide educational support only — always confirm clinical decisions with your doctor or pharmacist.',
      sources: ['DoseWave Educational Guide (Sample Prototype)'],
      timestamp: 'Just now',
    },
  ]);

  const addToast = useCallback((toast) => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    const newToast = {
      id,
      type: toast.type || 'info',
      title: toast.title || 'Update',
      message: toast.message || '',
    };
    setToasts((prev) => [...prev, newToast]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4500);
  }, []);

  const dismissToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const signIn = useCallback(
    (email) => {
      setIsAuthenticated(true);
      if (email) {
        setUser((prev) => ({ ...prev, email }));
      }
      addToast({
        type: 'success',
        title: 'Signed in to DoseWave',
        message: 'Loaded sample patient workspace for prototype demonstration.',
      });
    },
    [addToast]
  );

  const signOut = useCallback(() => {
    setIsAuthenticated(false);
    addToast({
      type: 'info',
      title: 'Signed out',
      message: 'You have securely exited the patient dashboard.',
    });
  }, [addToast]);

  const completeOnboarding = useCallback(
    (profileData) => {
      setUser((prev) => ({
        ...prev,
        ...profileData,
        emergencyContact: {
          ...prev.emergencyContact,
          ...(profileData.emergencyContact || {}),
        },
        preferences: {
          ...prev.preferences,
          ...(profileData.preferences || {}),
        },
      }));
      setIsAuthenticated(true);
      setOnboardingCompleted(true);
      addToast({
        type: 'success',
        title: 'Onboarding complete',
        message: 'Your health profile and notification preferences are saved in this demo.',
      });
    },
    [addToast]
  );

  const updateUserProfile = useCallback(
    (updates) => {
      setUser((prev) => ({ ...prev, ...updates }));
      addToast({
        type: 'success',
        title: 'Profile updated',
        message: 'Your sample patient settings have been updated.',
      });
    },
    [addToast]
  );

  const addMedication = useCallback(
    (medInput) => {
      const hasDosage = Boolean(medInput.dosageInstructions && medInput.dosageInstructions.trim());
      const status =
        medInput.verificationStatus ||
        (hasDosage ? 'Needs Review' : 'Incomplete Information');

      const newMed = {
        id: `med-${Date.now()}`,
        name: medInput.name,
        genericName: medInput.genericName || medInput.name,
        strength: medInput.strength || 'Not specified',
        formulation: medInput.formulation || 'Tablet',
        dosageInstructions: hasDosage ? medInput.dosageInstructions.trim() : null,
        frequency: medInput.frequency || (hasDosage ? 'As specified on Rx' : 'Awaiting verified Rx'),
        verificationStatus: status,
        active: true,
        source: medInput.source || 'Manual Patient Entry',
        lastUpdated: new Date().toISOString().slice(0, 10),
        manufacturer: medInput.manufacturer || 'Not specified',
        expiryDate: medInput.expiryDate || 'Not specified',
        prescriber: medInput.prescriber || 'Not attached',
        category: medInput.category || 'Patient Added Record',
        reviewAction: 'Pending Review',
        reconciliation: {
          patientRecord: {
            medicineName: medInput.name,
            strength: medInput.strength || 'Not entered',
            formulation: medInput.formulation || 'Not entered',
            frequency: medInput.frequency || 'Not specified',
            sourceLabel: medInput.source || 'Entered just now',
            completeness: hasDosage ? 'Partial' : 'Minimal',
          },
          prescriptionRecord: {
            medicineName: medInput.method === 'prescription' ? medInput.name : 'No prescription linked yet',
            strength: medInput.method === 'prescription' ? medInput.strength : 'Not available',
            formulation: medInput.method === 'prescription' ? medInput.formulation : 'Not available',
            dosage: hasDosage ? medInput.dosageInstructions : 'Pending prescription upload',
            sourceLabel: medInput.method === 'prescription' ? 'Simulated OCR Extract' : 'Awaiting Rx',
            completeness: medInput.method === 'prescription' ? 'Simulated Extract' : 'Missing',
          },
          referenceRecord: {
            medicineName: medInput.name,
            strength: 'Matching product not confirmed (Prototype)',
            formulation: medInput.formulation || 'Requires reference lookup',
            dosage: 'Prototype only — real drug database not connected',
            sourceLabel: 'Simulated Reference Check',
            completeness: 'Unconfirmed',
          },
          discrepancies: [
            {
              id: `disc-${Date.now()}`,
              field: 'Verification',
              title: hasDosage
                ? 'Requires professional verification before confirmation'
                : 'Source information incomplete (no verified dosage)',
              severity: 'moderate',
              detail:
                'Newly added prototype records remain unverified until reviewed against an authorized prescription and reference database.',
            },
          ],
          uncertainty: {
            extractionConfidence: medInput.confidence || 82,
            extractionNote:
              'Simulated extraction/entry confidence only. Does not indicate clinical safety.',
            sourceAvailability:
              medInput.method === 'prescription' ? '2 of 3 sources (Simulated)' : '1 of 3 sources',
            matchStatus: status,
            missingInformation: hasDosage
              ? ['Live drug registry confirmation (backend not connected)']
              : ['Verified prescription dosage instructions', 'Live drug registry confirmation'],
          },
        },
      };

      setMedications((prev) => [newMed, ...prev]);

      if (!hasDosage || status !== 'Verified') {
        setAlerts((prev) => [
          {
            id: `alt-${Date.now()}`,
            title: `${newMed.name} added as ${status}`,
            category: hasDosage ? 'Medication discrepancy' : 'Incomplete information',
            severity: 'Moderate',
            explanation: hasDosage
              ? 'Simulated extraction requires pharmacist or prescriber confirmation.'
              : 'No verified prescription instructions were supplied; dosing instructions are withheld.',
            relatedMedicine: `${newMed.name} (${newMed.strength})`,
            source: newMed.source,
            date: new Date().toISOString().slice(0, 10),
            recommendedNextStep: 'Open Medication Truth Center to review sources or request pharmacist review.',
            acknowledged: false,
          },
          ...prev,
        ]);
      }

      addToast({
        type: 'success',
        title: 'Medication record added',
        message: `${newMed.name} added with status "${newMed.verificationStatus}".`,
      });
      return newMed;
    },
    [addToast]
  );

  const updateMedicationReviewAction = useCallback(
    (medId, actionLabel) => {
      setMedications((prev) =>
        prev.map((m) => (m.id === medId ? { ...m, reviewAction: actionLabel } : m))
      );
      addToast({
        type: 'info',
        title: 'Verification workflow updated',
        message: `Status updated to "${actionLabel}" (prototype workflow).`,
      });
    },
    [addToast]
  );

  const toggleScheduleStatus = useCallback(
    (scheduleId, nextStatus) => {
      setSchedule((prev) =>
        prev.map((item) => (item.id === scheduleId ? { ...item, status: nextStatus } : item))
      );
      addToast({
        type: nextStatus === 'Taken' ? 'success' : 'info',
        title: `Dose marked as ${nextStatus}`,
        message: 'Sample medication calendar updated.',
      });
    },
    [addToast]
  );

  const toggleScheduleReminder = useCallback(
    (scheduleId) => {
      setSchedule((prev) =>
        prev.map((item) =>
          item.id === scheduleId ? { ...item, reminderEnabled: !item.reminderEnabled } : item
        )
      );
    },
    []
  );

  const acknowledgeAlert = useCallback(
    (alertId) => {
      setAlerts((prev) =>
        prev.map((a) => (a.id === alertId ? { ...a, acknowledged: !a.acknowledged } : a))
      );
    },
    []
  );

  const sendChatMessage = useCallback((promptText) => {
    const trimmed = promptText.trim();
    if (!trimmed) return;

    const userMsg = {
      id: `msg-u-${Date.now()}`,
      role: 'user',
      text: trimmed,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    const preset = AI_SAMPLE_RESPONSES[trimmed];
    let replyText;
    let replySources;

    if (preset) {
      replyText = preset.answer;
      replySources = preset.sources;
    } else if (trimmed.toLowerCase().includes('paracetamol')) {
      replyText =
        'In your sample records, Paracetamol has a strength discrepancy: your manual entry lists 500 mg, while Prescription #RX-2026-884 lists 650 mg Extended-Release. DoseWave highlights this mismatch rather than guessing, so you can ask your pharmacist which pack matches your prescription.';
      replySources = ['Medication Truth Center — Paracetamol', 'Rx #RX-2026-884 (Sample)'];
    } else if (trimmed.toLowerCase().includes('ibuprofen') || trimmed.toLowerCase().includes('lisinopril')) {
      replyText =
        'Your sample Interaction Checker notes a moderate documented interaction between Ibuprofen (an NSAID) and Lisinopril (an ACE inhibitor), because NSAIDs can reduce blood pressure control and stress the kidneys. Please consult your doctor or pharmacist before using pain relievers alongside blood pressure medicine.';
      replySources = ['Sample Clinical Pharmacology Reference — Sec 4.5', 'Medication Alert #alt-3'];
    } else {
      replyText =
        'This frontend prototype uses predefined informational responses rather than a live medical AI model. You can ask about your Paracetamol discrepancy, why a medicine is marked for review, what "after food" means, or explore the Medication Truth Center for source-by-source comparisons.';
      replySources = ['DoseWave Prototype Informational Engine (Simulated)'];
    }

    const botMsg = {
      id: `msg-a-${Date.now() + 1}`,
      role: 'assistant',
      text: replyText,
      sources: replySources,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setChatHistory((prev) => [...prev, userMsg, botMsg]);
  }, []);

  return (
    <AppContext.Provider
      value={{
        isAuthenticated,
        onboardingCompleted,
        user,
        medications,
        schedule,
        alerts,
        globalSearch,
        setGlobalSearch,
        toasts,
        addToast,
        dismissToast,
        signIn,
        signOut,
        completeOnboarding,
        updateUserProfile,
        addMedication,
        updateMedicationReviewAction,
        toggleScheduleStatus,
        toggleScheduleReminder,
        acknowledgeAlert,
        chatHistory,
        sendChatMessage,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
