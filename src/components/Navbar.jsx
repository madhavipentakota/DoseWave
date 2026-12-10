import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Menu, Bell, ChevronDown, User, Settings, LogOut, ShieldAlert } from 'lucide-react';
import SearchBar from './SearchBar';
import { useApp } from '../context/AppContext';

export default function Navbar({ onOpenMobileMenu }) {
  const { user, alerts, globalSearch, setGlobalSearch, signOut } = useApp();
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const notifRef = useRef(null);
  const profileRef = useRef(null);
  const navigate = useNavigate();
  const shouldReduceMotion = useReducedMotion();

  const unreadAlerts = alerts.filter((a) => !a.acknowledged);

  const hour = new Date().getHours();
  const greeting =
    hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';
  const formattedDate = new Date().toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

  useEffect(() => {
    const closeOnOutside = (e) => {
      if (notifRef.current && !notifRef.current.contains(e.target)) setNotifOpen(false);
      if (profileRef.current && !profileRef.current.contains(e.target)) setProfileOpen(false);
    };
    document.addEventListener('mousedown', closeOnOutside);
    return () => document.removeEventListener('mousedown', closeOnOutside);
  }, []);

  const handleSearchChange = (val) => {
    setGlobalSearch(val);
  };

  return (
    <header className="sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-[#E5EDF1] px-4 sm:px-6 lg:px-8 py-3">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={onOpenMobileMenu}
            aria-label="Open navigation menu"
            className="lg:hidden p-2 rounded-xl border border-[#E5EDF1] text-[#142D4E] hover:bg-[#F5F8FA]"
          >
            <Menu className="w-5 h-5" />
          </button>

          <div className="hidden sm:block">
            <p className="text-xs font-semibold text-[#087F78]">{formattedDate}</p>
            <p className="text-sm font-bold text-[#142D4E] truncate">
              {greeting}, {user.fullName.split(' ')[0]}
            </p>
          </div>
        </div>

        <div className="flex-1 max-w-md mx-2">
          <SearchBar
            value={globalSearch}
            onChange={handleSearchChange}
            placeholder="Search medicines, alerts, or records..."
            ariaLabel="Search patient workspace"
          />
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <span className="hidden xl:inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-semibold bg-[#E7F7F4] text-[#087F78] border border-[#13A89E]/20">
            Prototype Mode • Sample Data
          </span>

          {/* Notifications Dropdown */}
          <div className="relative" ref={notifRef}>
            <button
              type="button"
              onClick={() => {
                setNotifOpen((v) => !v);
                setProfileOpen(false);
              }}
              aria-label="Notifications"
              className="relative p-2.5 rounded-xl border border-[#E5EDF1] bg-white text-[#142D4E] hover:bg-[#F5F8FA] transition-colors"
            >
              <Bell className="w-4 h-4" />
              {unreadAlerts.length > 0 && (
                <span className="absolute -top-1 -right-1 h-4 min-w-[16px] px-1 rounded-full bg-[#D9535D] text-white text-[10px] font-bold flex items-center justify-center">
                  {unreadAlerts.length}
                </span>
              )}
            </button>

            <AnimatePresence>
              {notifOpen && (
                <motion.div
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 8, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 6 }}
                  transition={{ duration: 0.16 }}
                  className="absolute right-0 mt-2 w-80 bg-white border border-[#E5EDF1] rounded-2xl shadow-floating overflow-hidden z-40"
                >
                  <div className="px-4 py-3 border-b border-[#E5EDF1] flex items-center justify-between bg-[#F5F8FA]/70">
                    <span className="text-xs font-bold text-[#142D4E]">
                      Safety Notifications ({unreadAlerts.length} active)
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        setNotifOpen(false);
                        navigate('/dashboard/alerts');
                      }}
                      className="text-xs font-semibold text-[#13A89E] hover:text-[#087F78]"
                    >
                      View all
                    </button>
                  </div>
                  <div className="max-h-72 overflow-y-auto divide-y divide-[#E5EDF1]">
                    {alerts.slice(0, 4).map((a) => (
                      <button
                        key={a.id}
                        type="button"
                        onClick={() => {
                          setNotifOpen(false);
                          navigate('/dashboard/alerts');
                        }}
                        className="w-full text-left px-4 py-3 hover:bg-[#F5F8FA] transition-colors flex items-start gap-2.5"
                      >
                        <ShieldAlert
                          className={`w-4 h-4 shrink-0 mt-0.5 ${
                            a.severity === 'High'
                              ? 'text-[#D9535D]'
                              : a.severity === 'Moderate'
                              ? 'text-[#E6A23C]'
                              : 'text-[#13A89E]'
                          }`}
                        />
                        <div className="min-w-0">
                          <p className="text-xs font-semibold text-[#142D4E] line-clamp-1">
                            {a.title}
                          </p>
                          <p className="text-[11px] text-[#718096] line-clamp-2 mt-0.5">
                            {a.explanation}
                          </p>
                        </div>
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Profile Dropdown */}
          <div className="relative" ref={profileRef}>
            <button
              type="button"
              onClick={() => {
                setProfileOpen((v) => !v);
                setNotifOpen(false);
              }}
              className="flex items-center gap-2 pl-2 pr-2.5 py-1.5 rounded-xl border border-[#E5EDF1] bg-white hover:bg-[#F5F8FA] transition-colors"
            >
              <div className="h-7 w-7 rounded-lg bg-[#142D4E] text-white text-xs font-bold flex items-center justify-center">
                {user.fullName
                  .split(' ')
                  .map((n) => n[0])
                  .join('')
                  .slice(0, 2)}
              </div>
              <span className="hidden md:block text-xs font-semibold text-[#142D4E] max-w-[110px] truncate">
                {user.fullName}
              </span>
              <ChevronDown className="w-3.5 h-3.5 text-[#718096]" />
            </button>

            <AnimatePresence>
              {profileOpen && (
                <motion.div
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 8, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 6 }}
                  transition={{ duration: 0.16 }}
                  className="absolute right-0 mt-2 w-52 bg-white border border-[#E5EDF1] rounded-2xl shadow-floating py-1.5 z-40"
                >
                  <div className="px-3.5 py-2 border-b border-[#E5EDF1]">
                    <p className="text-xs font-bold text-[#142D4E] truncate">{user.fullName}</p>
                    <p className="text-[11px] text-[#718096] truncate">{user.email}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setProfileOpen(false);
                      navigate('/dashboard/profile');
                    }}
                    className="w-full text-left px-3.5 py-2 text-xs font-medium text-[#182B3A] hover:bg-[#F5F8FA] flex items-center gap-2"
                  >
                    <User className="w-3.5 h-3.5 text-[#718096]" /> My Profile
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setProfileOpen(false);
                      navigate('/dashboard/settings');
                    }}
                    className="w-full text-left px-3.5 py-2 text-xs font-medium text-[#182B3A] hover:bg-[#F5F8FA] flex items-center gap-2"
                  >
                    <Settings className="w-3.5 h-3.5 text-[#718096]" /> Settings
                  </button>
                  <div className="my-1 border-t border-[#E5EDF1]" />
                  <button
                    type="button"
                    onClick={() => {
                      setProfileOpen(false);
                      signOut();
                      navigate('/login');
                    }}
                    className="w-full text-left px-3.5 py-2 text-xs font-semibold text-[#D9535D] hover:bg-[#D9535D]/8 flex items-center gap-2"
                  >
                    <LogOut className="w-3.5 h-3.5" /> Logout
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </header>
  );
}
