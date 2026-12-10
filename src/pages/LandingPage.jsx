import React from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ShieldCheck,
  AlertTriangle,
  Sparkles,
  FileSearch,
  GitCompare,
  CalendarCheck2,
  ArrowRight,
  CheckCircle2,
  Eye,
  Lock,
  Stethoscope,
  Layers,
} from 'lucide-react';
import VerificationBadge from '../components/VerificationBadge';
import StatusIndicator from '../components/StatusIndicator';
import PageTransition from '../components/PageTransition';

function SectionReveal({ children, className = '', delay = 0 }) {
  const shouldReduceMotion = useReducedMotion();
  return (
    <motion.div
      initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export default function LandingPage() {
  const shouldReduceMotion = useReducedMotion();

  const features = [
    {
      icon: ShieldCheck,
      title: 'Medication Truth Center',
      description:
        'Compares patient-entered medicines, prescription extracts, and reference records side by side to spotlight strength or formulation mismatches.',
      accent: 'teal',
    },
    {
      icon: GitCompare,
      title: 'Interaction Reference Check',
      description:
        'Reviews paired medications against curated reference notes with clear severity badges and prompts for pharmacist discussion.',
      accent: 'navy',
    },
    {
      icon: CalendarCheck2,
      title: 'Verified-Only Schedule',
      description:
        'Builds daily, weekly, and monthly reminders strictly from confirmed prescriptions—never inventing new doses or schedules.',
      accent: 'teal',
    },
    {
      icon: Sparkles,
      title: 'Plain-Language AI Explainer',
      description:
        'Translates clinical labels like "after food" or "extended-release" into clear everyday language with transparent source citations.',
      accent: 'violet',
    },
    {
      icon: AlertTriangle,
      title: 'Prioritized Safety Alerts',
      description:
        'Surfaces allergy conflicts, incomplete records, and discrepancies clearly without hiding high-priority warnings.',
      accent: 'navy',
    },
    {
      icon: FileSearch,
      title: 'Uncertainty & Source Clarity',
      description:
        'Separates OCR legibility confidence from clinical safety so patients and clinicians always know what still needs confirmation.',
      accent: 'violet',
    },
  ];

  return (
    <PageTransition>
      {/* HERO SECTION */}
      <section
        id="home"
        className="relative overflow-hidden bg-gradient-to-br from-[#E7F7F4] via-[#F5F8FA] to-[#142D4E]/10 border-b border-[#E5EDF1]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#E5EDF1] shadow-sm text-xs font-semibold text-[#142D4E]">
              <StatusIndicator tone="teal" pulse />
              <span>DoseWave • Medication Clarity. Smarter Safety.</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-extrabold text-[#142D4E] tracking-tight leading-[1.12]">
              Your Medication. Verified. Organized. Understood.
            </h1>

            <p className="text-base sm:text-lg text-[#203F61]/85 leading-relaxed max-w-xl">
              Manage your medicines with confidence. DoseWave helps identify medication information discrepancies, understand potential risks and organize your medication records.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <Link
                to="/onboarding"
                className="px-6 py-3.5 rounded-xl bg-[#13A89E] hover:bg-[#087F78] text-white font-semibold text-sm inline-flex items-center gap-2 shadow-sm transition-all"
              >
                <span>Get Started</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href="#features"
                className="px-6 py-3.5 rounded-xl bg-white border border-[#E5EDF1] hover:border-[#13A89E] text-[#142D4E] font-semibold text-sm transition-colors"
              >
                Explore Features
              </a>
              <Link
                to="/dashboard/verification"
                className="text-sm font-semibold text-[#087F78] hover:underline inline-flex items-center gap-1 px-2 py-2"
              >
                Preview Truth Center <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-5 text-xs text-[#718096]">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#239B70]" /> Multi-source discrepancy detection
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-[#8067D8]" /> Plain-language explanations
              </span>
            </div>
          </div>

          {/* HERO DASHBOARD PREVIEW */}
          <div className="lg:col-span-6 relative">
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="dw-card p-5 sm:p-6 shadow-floating relative bg-white"
            >
              <div className="flex items-center justify-between pb-4 mb-4 border-b border-[#E5EDF1]">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#13A89E]">
                    Medication Truth Center Preview
                  </p>
                  <h2 className="text-base font-bold text-[#142D4E]">
                    Paracetamol Reconciliation Check
                  </h2>
                </div>
                <VerificationBadge status="Conflicting Information" size="sm" />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-4">
                <div className="rounded-xl bg-[#F5F8FA] border border-[#E5EDF1] p-3">
                  <p className="text-[11px] font-semibold text-[#718096]">Patient Record</p>
                  <p className="text-sm font-bold text-[#142D4E] mt-1">500 mg</p>
                  <p className="text-[11px] text-[#718096]">Standard Tablet</p>
                </div>
                <div className="rounded-xl bg-[#D9535D]/6 border border-[#D9535D]/30 p-3">
                  <p className="text-[11px] font-semibold text-[#B53741]">Prescription Extract</p>
                  <p className="text-sm font-bold text-[#142D4E] mt-1">650 mg</p>
                  <p className="text-[11px] text-[#B53741]">Strength mismatch</p>
                </div>
                <div className="rounded-xl bg-[#E6A23C]/8 border border-[#E6A23C]/30 p-3">
                  <p className="text-[11px] font-semibold text-[#A66E14]">Reference Source</p>
                  <p className="text-xs font-bold text-[#142D4E] mt-1">Unconfirmed pack</p>
                  <p className="text-[11px] text-[#718096]">Needs pharmacist check</p>
                </div>
              </div>

              <div className="rounded-xl bg-[#8067D8]/8 border border-[#8067D8]/25 p-3.5 flex items-start gap-3">
                <div className="h-8 w-8 rounded-lg bg-[#8067D8] text-white flex items-center justify-center shrink-0">
                  <Sparkles className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs font-bold text-[#142D4E]">
                    AI Plain-Language Summary (Sample)
                  </p>
                  <p className="text-xs text-[#203F61] mt-0.5 leading-relaxed">
                    Your manual log lists 500 mg while Prescription #RX-2026-884 lists 650 mg Extended-Release. DoseWave never guesses—confirm the pack with your pharmacist.
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Floating verified card */}
            <motion.div
              animate={shouldReduceMotion ? undefined : { y: [0, -6, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
              className="hidden sm:flex items-center gap-3 dw-card px-4 py-3 shadow-card-hover absolute -bottom-5 -left-4 bg-white"
            >
              <div className="h-9 w-9 rounded-xl bg-[#239B70]/12 text-[#239B70] flex items-center justify-center">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-bold text-[#142D4E]">Metformin 500 mg ER</p>
                <p className="text-[11px] text-[#239B70] font-medium">3/3 sources verified</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* PROBLEM STATEMENT */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionReveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 space-y-3">
              <span className="text-xs font-bold uppercase tracking-wider text-[#13A89E]">
                The Medication Information Gap
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#142D4E]">
                Why medication records often disagree
              </h2>
              <p className="text-sm sm:text-base text-[#718096] leading-relaxed">
                Patients frequently juggle paper prescriptions, home blister packs, and verbal instructions from multiple clinics. Small differences in strength, release type, or allergy notes are easy to miss.
              </p>
            </div>
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-4">
              {[
                {
                  title: 'Fragmented Records',
                  desc: 'Patient memory, clinic printouts, and pharmacy labels rarely live in one structured view.',
                },
                {
                  title: 'Hidden Mismatches',
                  desc: '500 mg standard tablets vs. 650 mg extended-release packs look similar at a glance.',
                },
                {
                  title: 'Complex Jargon',
                  desc: 'Dense abbreviations and uncontextualized warnings make it hard to know what to ask a doctor.',
                },
              ].map((item) => (
                <div key={item.title} className="dw-card p-5 space-y-2">
                  <div className="h-2 w-10 rounded-full bg-[#13A89E]" />
                  <h3 className="text-sm font-bold text-[#142D4E]">{item.title}</h3>
                  <p className="text-xs text-[#718096] leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </SectionReveal>
      </section>

      {/* HOW IT WORKS */}
      <section id="how-it-works" className="py-16 bg-white border-y border-[#E5EDF1]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionReveal className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-[#13A89E]">
              How DoseWave Works
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#142D4E] mt-2">
              Three-step reconciliation built around patient safety
            </h2>
          </SectionReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                step: '01',
                title: 'Capture Medicine Records',
                desc: 'Add medicines manually, upload a prescription, or run a simulated package scan to structure name, strength, and formulation.',
              },
              {
                step: '02',
                title: 'Compare Across Three Sources',
                desc: 'DoseWave places Patient Entry, Prescription Extract, and Reference Data side by side in the Medication Truth Center.',
              },
              {
                step: '03',
                title: 'Clarify & Confirm Professionally',
                desc: 'Unmatched or conflicting fields are flagged for pharmacist or doctor review rather than automatically overwritten.',
              },
            ].map((item, i) => (
              <SectionReveal key={item.step} delay={i * 0.08} className="dw-card p-6 bg-[#F5F8FA]/50">
                <span className="inline-flex items-center justify-center h-10 w-10 rounded-xl bg-[#142D4E] text-white text-sm font-bold mb-4">
                  {item.step}
                </span>
                <h3 className="text-lg font-bold text-[#142D4E] mb-2">{item.title}</h3>
                <p className="text-sm text-[#718096] leading-relaxed">{item.desc}</p>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* MAIN FEATURES */}
      <section id="features" className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionReveal className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-wider text-[#13A89E]">
            Platform Capabilities
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#142D4E] mt-2">
            Designed for clarity, not clinical guesswork
          </h2>
        </SectionReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((feat, idx) => {
            const Icon = feat.icon;
            const iconStyle =
              feat.accent === 'violet'
                ? 'bg-[#8067D8]/12 text-[#8067D8]'
                : feat.accent === 'navy'
                ? 'bg-[#142D4E]/10 text-[#142D4E]'
                : 'bg-[#E7F7F4] text-[#087F78]';

            return (
              <SectionReveal key={feat.title} delay={idx * 0.05}>
                <div className="dw-card p-6 h-full hover:shadow-card-hover transition-shadow">
                  <div className={`h-11 w-11 rounded-xl flex items-center justify-center mb-4 ${iconStyle}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-bold text-[#142D4E] mb-2">{feat.title}</h3>
                  <p className="text-sm text-[#718096] leading-relaxed">{feat.description}</p>
                </div>
              </SectionReveal>
            );
          })}
        </div>
      </section>

      {/* VERIFICATION WORKFLOW & WHY DIFFERENT */}
      <section id="about" className="py-16 bg-white border-y border-[#E5EDF1]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
          <SectionReveal className="space-y-5">
            <span className="text-xs font-bold uppercase tracking-wider text-[#13A89E]">
              Why DoseWave Is Different
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#142D4E]">
              Built around transparent uncertainty and human-in-the-loop verification
            </h2>
            <p className="text-sm sm:text-base text-[#718096] leading-relaxed">
              Ordinary reminder apps assume every manually typed medicine is accurate. DoseWave treats medication data as something that must be cross-checked, reconciled, and explained.
            </p>
            <div className="space-y-3 pt-1">
              {[
                {
                  icon: Layers,
                  title: 'Never Auto-Selects Conflicting Strengths',
                  text: 'When a patient log and prescription disagree, DoseWave preserves both records and flags the conflict for review.',
                },
                {
                  icon: Eye,
                  title: 'Separates Extraction Confidence from Clinical Risk',
                  text: 'An OCR legibility percentage tells you how clearly text was read—never whether a medicine is safe.',
                },
                {
                  icon: Stethoscope,
                  title: 'Professional Review Workflows',
                  text: 'One-click actions help patients mark entries for pharmacist confirmation or doctor follow-up.',
                },
              ].map((row) => {
                const Icon = row.icon;
                return (
                  <div key={row.title} className="flex items-start gap-3.5 dw-card p-4">
                    <div className="h-9 w-9 rounded-xl bg-[#E7F7F4] text-[#087F78] flex items-center justify-center shrink-0">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-[#142D4E]">{row.title}</h4>
                      <p className="text-xs text-[#718096] mt-0.5 leading-relaxed">{row.text}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </SectionReveal>

          {/* SAFETY & TRANSPARENCY CARD */}
          <SectionReveal delay={0.1} className="dw-card p-6 sm:p-8 bg-[#F5F8FA]">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#142D4E] text-white text-xs font-semibold mb-4">
              <Lock className="w-3.5 h-3.5 text-[#13A89E]" />
              Safety & Research Transparency
            </div>
            <h3 className="text-xl font-bold text-[#142D4E] mb-3">
              Clear boundaries for responsible healthcare software
            </h3>
            <ul className="space-y-3 text-sm text-[#182B3A]">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#13A89E] shrink-0 mt-1" />
                <span>
                  DoseWave supports medication organization and discrepancy awareness; it does not diagnose conditions, prescribe treatment, or guarantee prevention of medication errors.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#13A89E] shrink-0 mt-1" />
                <span>
                  This frontend prototype uses clearly labelled sample records, simulated OCR extraction previews, and predefined educational assistant replies.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#13A89E] shrink-0 mt-1" />
                <span>
                  Dosage instructions are only displayed when supplied by a prescription or verified source—never fabricated automatically.
                </span>
              </li>
            </ul>
            <div className="mt-6 pt-5 border-t border-[#E5EDF1] flex flex-wrap gap-3">
              <Link
                to="/dashboard"
                className="px-5 py-2.5 rounded-xl bg-[#142D4E] hover:bg-[#203F61] text-white text-sm font-semibold transition-colors"
              >
                Explore Interactive Dashboard
              </Link>
              <Link
                to="/dashboard/verification"
                className="px-5 py-2.5 rounded-xl bg-white border border-[#E5EDF1] hover:border-[#13A89E] text-[#142D4E] text-sm font-semibold transition-colors"
              >
                Open Truth Center
              </Link>
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionReveal className="rounded-[20px] bg-gradient-to-r from-[#142D4E] to-[#203F61] p-8 sm:p-12 text-white flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 shadow-floating">
          <div className="space-y-2 max-w-xl">
            <p className="text-xs font-bold uppercase tracking-wider text-[#13A89E]">
              Interactive Final-Year CSE Prototype
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold">
              Experience clearer medication reconciliation today
            </h2>
            <p className="text-sm text-white/80">
              Walk through patient onboarding, inspect the Medication Truth Center, or explore simulated safety alerts.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              to="/onboarding"
              className="px-6 py-3 rounded-xl bg-[#13A89E] hover:bg-[#087F78] text-white text-sm font-semibold transition-colors"
            >
              Start Onboarding
            </Link>
            <Link
              to="/login"
              className="px-6 py-3 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white text-sm font-semibold transition-colors"
            >
              Sign In to Demo
            </Link>
          </div>
        </SectionReveal>
      </section>
    </PageTransition>
  );
}
