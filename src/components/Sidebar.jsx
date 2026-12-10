import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  LayoutDashboard,
  Pill,
  PlusCircle,
  ShieldCheck,
  GitCompare,
  CalendarDays,
  BellRing,
  Sparkles,
  MapPin,
  UserCircle,
  Settings,
  LogOut,
  X,
} from 'lucide-react';
import Logo from './Logo';
import { useApp } from '../context/AppContext';

export const SIDEBAR_ITEMS = [
  { label: 'Overview', to: '/dashboard', icon: LayoutDashboard, end: true },
  { label: 'My Medications', to: '/dashboard/medications', icon: Pill },
  { label: 'Add Medication', to: '/dashboard/add-medication', icon: PlusCircle },
  {
    label: 'Medication Verification',
    to: '/dashboard/verification',
    icon: ShieldCheck,
    highlight: 'Core',
  },
  { label: 'Interaction Checker', to: '/dashboard/interactions', icon: GitCompare },
  { label: 'Medication Schedule', to: '/dashboard/schedule', icon: CalendarDays },
  { label: 'Safety Alerts', to: '/dashboard/alerts', icon: BellRing, hasAlertBadge: true },
  {
    label: 'AI Health Assistant',
    to: '/dashboard/assistant',
    icon: Sparkles,
    isAI: true,
  },
  { label: 'Nearby Healthcare', to: '/dashboard/nearby', icon: MapPin },
  { label: 'My Profile', to: '/dashboard/profile', icon: UserCircle },
  { label: 'Settings', to: '/dashboard/settings', icon: Settings },
];

function SidebarContent({ onNavigate }) {
  const { alerts, signOut } = useApp();
  const navigate = useNavigate();
  const unreadAlerts = alerts.filter((a) => !a.acknowledged).length;

  const handleLogout = () => {
    signOut();
    navigate('/login');
    if (onNavigate) onNavigate();
  };

  return (
    <div className="flex flex-col h-full bg-[#142D4E] text-white">
      <div className="px-5 py-5 border-b border-white/10 flex items-center justify-between">
        <NavLink to="/" onClick={onNavigate} className="focus:outline-none">
          <Logo light showTagline />
        </NavLink>
      </div>

      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto dw-scrollbar" aria-label="Dashboard navigation">
        {SIDEBAR_ITEMS.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              onClick={onNavigate}
              className={({ isActive }) =>
                `group flex items-center justify-between gap-2.5 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all ${
                  isActive
                    ? item.isAI
                      ? 'bg-[#8067D8] text-white shadow-sm'
                      : 'bg-[#13A89E] text-white shadow-sm'
                    : 'text-white/80 hover:bg-[#203F61] hover:text-white'
                }`
              }
            >
              <span className="flex items-center gap-3 min-w-0">
                <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span className="truncate">{item.label}</span>
              </span>
              {item.highlight && (
                <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-white/15 text-[#E7F7F4]">
                  {item.highlight}
                </span>
              )}
              {item.hasAlertBadge && unreadAlerts > 0 && (
                <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-[#D9535D] text-white">
                  {unreadAlerts}
                </span>
              )}
            </NavLink>
          );
        })}
      </nav>

      <div className="p-3 border-t border-white/10">
        <button
          type="button"
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium text-white/80 hover:bg-[#203F61] hover:text-white transition-colors"
        >
          <LogOut className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>Logout</span>
        </button>
      </div>
    </div>
  );
}

export default function Sidebar({ mobileOpen, onClose }) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <>
      <aside className="hidden lg:block w-64 xl:w-72 shrink-0 h-screen sticky top-0 border-r border-[#142D4E]">
        <SidebarContent />
      </aside>

      <AnimatePresence>
        {mobileOpen && (
          <div className="fixed inset-0 z-50 lg:hidden flex">
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={onClose}
              className="fixed inset-0 bg-[#142D4E]/50 backdrop-blur-[2px]"
            />
            <motion.aside
              initial={shouldReduceMotion ? false : { x: '-100%' }}
              animate={{ x: 0 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { x: '-100%' }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 w-72 max-w-[85vw] h-full shadow-2xl"
            >
              <button
                type="button"
                onClick={onClose}
                aria-label="Close navigation menu"
                className="absolute top-4 right-3 z-20 p-1.5 rounded-lg text-white/80 hover:bg-white/10"
              >
                <X className="w-5 h-5" />
              </button>
              <SidebarContent onNavigate={onClose} />
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
