import React, { useState } from 'react';
import { Link, NavLink, Outlet } from 'react-router-dom';
import { Menu, X, ShieldCheck } from 'lucide-react';
import Logo from '../components/Logo';

export default function PublicLayout() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { label: 'Home', href: '/#home' },
    { label: 'Features', href: '/#features' },
    { label: 'How It Works', href: '/#how-it-works' },
    { label: 'About', href: '/#about' },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F8FA] text-[#182B3A]">
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-[#E5EDF1]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <Link to="/" className="focus:outline-none">
            <Logo />
          </Link>

          <nav className="hidden md:flex items-center gap-7" aria-label="Primary">
            {navLinks.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-sm font-medium text-[#203F61] hover:text-[#13A89E] transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <NavLink
              to="/login"
              className="px-4 py-2 rounded-xl text-sm font-semibold text-[#142D4E] hover:bg-[#F5F8FA] transition-colors"
            >
              Sign In
            </NavLink>
            <NavLink
              to="/onboarding"
              className="px-4 py-2.5 rounded-xl bg-[#13A89E] hover:bg-[#087F78] text-white text-sm font-semibold shadow-sm transition-colors"
            >
              Get Started
            </NavLink>
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Toggle public navigation"
            className="md:hidden p-2 rounded-xl border border-[#E5EDF1] text-[#142D4E]"
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {menuOpen && (
          <div className="md:hidden border-t border-[#E5EDF1] bg-white px-4 py-4 space-y-3">
            {navLinks.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="block py-1.5 text-sm font-medium text-[#142D4E]"
              >
                {item.label}
              </a>
            ))}
            <div className="pt-2 border-t border-[#E5EDF1] flex gap-2.5">
              <Link
                to="/login"
                onClick={() => setMenuOpen(false)}
                className="flex-1 text-center py-2.5 rounded-xl border border-[#E5EDF1] text-sm font-semibold text-[#142D4E]"
              >
                Sign In
              </Link>
              <Link
                to="/onboarding"
                onClick={() => setMenuOpen(false)}
                className="flex-1 text-center py-2.5 rounded-xl bg-[#13A89E] text-white text-sm font-semibold"
              >
                Get Started
              </Link>
            </div>
          </div>
        )}
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="bg-[#142D4E] text-white border-t border-[#203F61]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2 space-y-3">
            <Logo light showTagline />
            <p className="text-sm text-white/75 max-w-md leading-relaxed">
              DoseWave is an AI-assisted medication reconciliation and patient safety frontend prototype designed to help patients identify medication discrepancies and prepare informed questions for healthcare professionals.
            </p>
            <p className="inline-flex items-center gap-2 text-xs text-[#E7F7F4] bg-white/10 px-3 py-1.5 rounded-full">
              <ShieldCheck className="w-4 h-4 text-[#13A89E]" />
              Educational & Research Prototype — Does not replace medical advice
            </p>
          </div>

          <div>
            <h4 className="text-sm font-bold mb-3 text-white">Platform</h4>
            <ul className="space-y-2 text-sm text-white/75">
              <li>
                <a href="/#features" className="hover:text-[#13A89E] transition-colors">
                  Features
                </a>
              </li>
              <li>
                <a href="/#how-it-works" className="hover:text-[#13A89E] transition-colors">
                  How It Works
                </a>
              </li>
              <li>
                <Link to="/dashboard/verification" className="hover:text-[#13A89E] transition-colors">
                  Medication Truth Center
                </Link>
              </li>
              <li>
                <Link to="/dashboard" className="hover:text-[#13A89E] transition-colors">
                  Demo Dashboard
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold mb-3 text-white">Project & Contact</h4>
            <ul className="space-y-2 text-sm text-white/75">
              <li>Final-Year CSE Research Prototype</li>
              <li>contact@dosewave-demo.example</li>
              <li>
                <Link to="/login" className="hover:text-[#13A89E] transition-colors">
                  Patient Sign In
                </Link>
              </li>
              <li>
                <Link to="/onboarding" className="hover:text-[#13A89E] transition-colors">
                  Start Onboarding
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-white/10 py-4 px-4 text-center text-xs text-white/60">
          © 2026 DoseWave Prototype • Built for Patient Safety & Medication Clarity Research
        </div>
      </footer>
    </div>
  );
}
