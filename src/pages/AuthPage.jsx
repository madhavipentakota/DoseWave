import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, ShieldCheck, CheckCircle2, AlertCircle, ArrowRight } from 'lucide-react';
import Logo from '../components/Logo';
import PageTransition from '../components/PageTransition';
import Modal from '../components/Modal';
import { useApp } from '../context/AppContext';

export default function AuthPage({ defaultMode = 'login' }) {
  const [mode, setMode] = useState(defaultMode);
  const [email, setEmail] = useState('aarav.sharma@example.com');
  const [password, setPassword] = useState('DoseWave2026!');
  const [fullName, setFullName] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [forgotOpen, setForgotOpen] = useState(false);
  const [resetEmail, setResetEmail] = useState('');
  const [resetSent, setResetSent] = useState(false);

  const { signIn, addToast } = useApp();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');

    if (!email.trim() || !email.includes('@')) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }
    if (password.length < 6) {
      setErrorMsg('Password must be at least 6 characters.');
      return;
    }
    if (mode === 'signup' && fullName.trim().length < 2) {
      setErrorMsg('Please enter your full name to create a sample account.');
      return;
    }

    if (mode === 'signup') {
      setSuccessMsg('Sample account created! Redirecting to patient onboarding...');
      setTimeout(() => {
        navigate('/onboarding');
      }, 650);
    } else {
      setSuccessMsg('Authenticated in prototype mode. Opening dashboard...');
      signIn(email.trim());
      setTimeout(() => {
        navigate('/dashboard');
      }, 500);
    }
  };

  const handleGoogleDemo = () => {
    addToast({
      type: 'info',
      title: 'Google Sign-In (Frontend Demo)',
      message: 'Simulated OAuth demo sign-in completed without external credentials.',
    });
    signIn('aarav.sharma@example.com');
    navigate('/dashboard');
  };

  const handleResetSubmit = (e) => {
    e.preventDefault();
    if (!resetEmail.includes('@')) return;
    setResetSent(true);
  };

  return (
    <PageTransition className="min-h-screen grid grid-cols-1 lg:grid-cols-12 bg-[#F5F8FA]">
      {/* Left Form Panel */}
      <div className="lg:col-span-6 flex flex-col justify-center px-6 sm:px-12 lg:px-16 py-10 bg-white border-r border-[#E5EDF1]">
        <div className="max-w-md w-full mx-auto space-y-6">
          <div className="flex items-center justify-between">
            <Link to="/">
              <Logo />
            </Link>
            <Link
              to="/"
              className="text-xs font-semibold text-[#718096] hover:text-[#142D4E] transition-colors"
            >
              Back to Home
            </Link>
          </div>

          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-[#142D4E]">
              {mode === 'login' ? 'Sign in to DoseWave' : 'Create your patient profile'}
            </h1>
            <p className="text-sm text-[#718096] mt-1">
              {mode === 'login'
                ? 'Access your medication records, verification center, and schedule.'
                : 'Set up your prototype medication workspace in a few guided steps.'}
            </p>
          </div>

          <div className="inline-flex p-1 rounded-xl bg-[#F5F8FA] border border-[#E5EDF1] w-full">
            <button
              type="button"
              onClick={() => {
                setMode('login');
                setErrorMsg('');
                setSuccessMsg('');
              }}
              className={`flex-1 py-2 rounded-lg text-xs font-semibold transition-colors ${
                mode === 'login'
                  ? 'bg-white text-[#142D4E] shadow-sm'
                  : 'text-[#718096] hover:text-[#142D4E]'
              }`}
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => {
                setMode('signup');
                setErrorMsg('');
                setSuccessMsg('');
              }}
              className={`flex-1 py-2 rounded-lg text-xs font-semibold transition-colors ${
                mode === 'signup'
                  ? 'bg-white text-[#142D4E] shadow-sm'
                  : 'text-[#718096] hover:text-[#142D4E]'
              }`}
            >
              Create Account
            </button>
          </div>

          {errorMsg && (
            <div className="rounded-xl bg-[#D9535D]/10 border border-[#D9535D]/30 px-4 py-3 text-xs font-medium text-[#B53741] flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          {successMsg && (
            <div className="rounded-xl bg-[#239B70]/10 border border-[#239B70]/30 px-4 py-3 text-xs font-medium text-[#1A7B58] flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>{successMsg}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            {mode === 'signup' && (
              <div>
                <label htmlFor="auth-name" className="block text-xs font-semibold text-[#142D4E] mb-1.5">
                  Full Name
                </label>
                <input
                  id="auth-name"
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="e.g., Aarav Sharma"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5EDF1] text-sm focus:outline-none focus:border-[#13A89E] focus:ring-2 focus:ring-[#13A89E]/15"
                />
              </div>
            )}

            <div>
              <label htmlFor="auth-email" className="block text-xs font-semibold text-[#142D4E] mb-1.5">
                Email Address
              </label>
              <input
                id="auth-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@example.com"
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5EDF1] text-sm focus:outline-none focus:border-[#13A89E] focus:ring-2 focus:ring-[#13A89E]/15"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label htmlFor="auth-password" className="block text-xs font-semibold text-[#142D4E]">
                  Password
                </label>
                {mode === 'login' && (
                  <button
                    type="button"
                    onClick={() => {
                      setResetEmail(email);
                      setResetSent(false);
                      setForgotOpen(true);
                    }}
                    className="text-xs font-semibold text-[#13A89E] hover:text-[#087F78]"
                  >
                    Forgot password?
                  </button>
                )}
              </div>
              <div className="relative">
                <input
                  id="auth-password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter password"
                  className="w-full pl-3.5 pr-10 py-2.5 rounded-xl border border-[#E5EDF1] text-sm focus:outline-none focus:border-[#13A89E] focus:ring-2 focus:ring-[#13A89E]/15"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#718096] hover:text-[#142D4E]"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-[#13A89E] hover:bg-[#087F78] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors shadow-sm"
            >
              <span>{mode === 'login' ? 'Sign In to Dashboard' : 'Create Sample Account'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          <div className="relative flex items-center py-1">
            <div className="flex-grow border-t border-[#E5EDF1]" />
            <span className="px-3 text-[11px] font-medium text-[#718096]">
              OR (Frontend Demo Only)
            </span>
            <div className="flex-grow border-t border-[#E5EDF1]" />
          </div>

          <button
            type="button"
            onClick={handleGoogleDemo}
            className="w-full py-2.5 px-4 rounded-xl border border-[#E5EDF1] bg-white hover:bg-[#F5F8FA] text-[#142D4E] text-sm font-semibold inline-flex items-center justify-center gap-2.5 transition-colors"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24" aria-hidden="true">
              <path
                fill="#4285F4"
                d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.4h6.5c-.3 1.5-1.1 2.8-2.4 3.6v3h3.9c2.3-2.1 3.5-5.2 3.5-8.7z"
              />
              <path
                fill="#34A853"
                d="M12 24c3.2 0 6-1.1 8-2.9l-3.9-3c-1.1.7-2.5 1.2-4.1 1.2-3.1 0-5.8-2.1-6.7-5H1.3v3.1C3.3 21.3 7.3 24 12 24z"
              />
              <path
                fill="#FBBC05"
                d="M5.3 14.3c-.2-.7-.4-1.5-.4-2.3s.1-1.6.4-2.3V6.6H1.3C.5 8.2 0 10.1 0 12s.5 3.8 1.3 5.4l4-3.1z"
              />
              <path
                fill="#EA4335"
                d="M12 4.7c1.8 0 3.3.6 4.6 1.8l3.4-3.4C17.9 1.2 15.2 0 12 0 7.3 0 3.3 2.7 1.3 6.6l4 3.1c.9-2.9 3.6-5 6.7-5z"
              />
            </svg>
            <span>Continue with Google (Demo Preview)</span>
          </button>

          <p className="text-[11px] text-center text-[#718096]">
            Prototype note: No real authentication backend is connected yet. Sample patient data loads locally.
          </p>
        </div>
      </div>

      {/* Right Preview Panel */}
      <div className="hidden lg:flex lg:col-span-6 bg-gradient-to-br from-[#142D4E] via-[#203F61] to-[#087F78] p-12 flex-col justify-between text-white">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 border border-white/15 w-fit text-xs font-semibold">
          <ShieldCheck className="w-4 h-4 text-[#13A89E]" />
          Patient-Centered Medication Reconciliation
        </div>

        <div className="space-y-6 max-w-lg">
          <h2 className="text-3xl font-bold leading-tight">
            Bring prescriptions, home medicines, and safety checks into one clear workspace.
          </h2>
          <p className="text-sm text-white/80 leading-relaxed">
            DoseWave flags discrepancies across your records and helps you prepare clear questions for your pharmacist or physician.
          </p>

          <div className="rounded-2xl bg-white/10 border border-white/15 p-5 space-y-3">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-[#E7F7F4]">Sample Verification Snapshot</span>
              <span className="px-2 py-0.5 rounded-full bg-[#239B70]/25 text-[#E7F7F4]">
                Active Prototype
              </span>
            </div>
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="rounded-xl bg-[#142D4E]/60 p-3">
                <p className="text-white/65">Verified Records</p>
                <p className="text-xl font-bold mt-1">3 Medicines</p>
              </div>
              <div className="rounded-xl bg-[#142D4E]/60 p-3">
                <p className="text-white/65">Flagged Mismatches</p>
                <p className="text-xl font-bold mt-1 text-[#E6A23C]">2 Alerts</p>
              </div>
            </div>
          </div>
        </div>

        <p className="text-xs text-white/60">
          DoseWave — Medication Clarity. Smarter Safety.
        </p>
      </div>

      <Modal
        isOpen={forgotOpen}
        onClose={() => setForgotOpen(false)}
        title="Reset Password (Prototype)"
        subtitle="Demonstrates frontend password recovery flow"
        maxWidth="max-w-md"
      >
        {resetSent ? (
          <div className="space-y-4">
            <div className="rounded-xl bg-[#239B70]/10 border border-[#239B70]/25 p-4 text-sm text-[#1A7B58] flex items-start gap-2.5">
              <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" />
              <p>
                Simulated reset link prepared for <strong>{resetEmail}</strong>. In production, this will trigger an encrypted verification email.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setForgotOpen(false)}
              className="w-full py-2.5 rounded-xl bg-[#142D4E] text-white text-sm font-semibold"
            >
              Return to Sign In
            </button>
          </div>
        ) : (
          <form onSubmit={handleResetSubmit} className="space-y-4">
            <div>
              <label htmlFor="reset-email" className="block text-xs font-semibold text-[#142D4E] mb-1.5">
                Account Email
              </label>
              <input
                id="reset-email"
                type="email"
                required
                value={resetEmail}
                onChange={(e) => setResetEmail(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5EDF1] text-sm focus:outline-none focus:border-[#13A89E]"
              />
            </div>
            <button
              type="submit"
              className="w-full py-2.5 rounded-xl bg-[#13A89E] hover:bg-[#087F78] text-white text-sm font-semibold transition-colors"
            >
              Send Demo Reset Link
            </button>
          </form>
        )}
      </Modal>
    </PageTransition>
  );
}
