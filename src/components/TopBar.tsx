import React, { useState } from 'react';
import {
  Wifi,
  WifiOff,
  RefreshCw,
  Bell,
  Globe,
  ShieldCheck,
  LogOut,
  LogIn,
  Sun,
  Moon,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { translations } from '../i18n/translations';
import type { UserRole } from '../types';

export const TopBar: React.FC = () => {
  const {
    role,
    setRole,
    language,
    setLanguage,
    isOffline,
    toggleOffline,
    offlineDrafts,
    syncOfflineDrafts,
    notifications,
    markNotificationsRead,
    isAuthenticated,
    logout,
    userName,
    theme,
    toggleTheme,
  } = useApp();

  const t = translations[language];
  const [showNotifs, setShowNotifs] = useState(false);
  const unreadCount = notifications.filter((n) => !n.read).length;

  const roles: { id: UserRole; label: string }[] = [
    { id: 'customer', label: t.customer },
    { id: 'professional', label: t.professional },
    { id: 'coordinator', label: t.coordinator },
    { id: 'shop', label: t.shop },
    { id: 'admin', label: t.admin },
  ];

  return (
    <header className="sticky top-0 z-40 bg-emerald-800 text-white shadow-md">
      {/* Demo & Connectivity Banner */}
      <div className="bg-emerald-950/80 px-3 py-1 text-[11px] flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1 font-medium text-amber-300">
          <ShieldCheck className="w-3.5 h-3.5" />
          {t.demoBadge}
        </span>

        <div className="flex items-center gap-2">
          <button
            onClick={toggleOffline}
            className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-medium transition ${
              isOffline
                ? 'bg-amber-500 text-stone-950'
                : 'bg-emerald-700 text-emerald-100 hover:bg-emerald-600'
            }`}
            title="Toggle Offline / Low-Internet Simulation"
          >
            {isOffline ? <WifiOff className="w-3 h-3" /> : <Wifi className="w-3 h-3" />}
            {isOffline ? t.offlineMode : t.onlineMode}
          </button>

          {offlineDrafts.length > 0 && !isOffline && (
            <button
              onClick={syncOfflineDrafts}
              className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-sky-500 text-white text-[11px] font-semibold animate-pulse"
            >
              <RefreshCw className="w-3 h-3" />
              Sync ({offlineDrafts.length})
            </button>
          )}
        </div>
      </div>

      {/* Main Header */}
      <div className="max-w-6xl mx-auto px-3 py-2.5 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-9 h-9 rounded-xl bg-amber-400 text-emerald-950 font-extrabold flex items-center justify-center text-lg shrink-0 shadow">
            GS
          </div>
          <div className="truncate">
            <h1 className="font-bold text-base sm:text-lg leading-tight truncate">
              {t.appName}
            </h1>
            <p className="text-[11px] text-emerald-200 truncate hidden sm:block">
              {t.tagline}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2">
          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="p-2 rounded-lg bg-emerald-700 hover:bg-emerald-600 transition"
            aria-label="Toggle Light/Dark Mode"
            title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          >
            {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-300" /> : <Moon className="w-4 h-4" />}
          </button>

          {/* Language Switcher */}
          <button
            onClick={() => setLanguage(language === 'en' ? 'te' : 'en')}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-emerald-700 hover:bg-emerald-600 text-xs font-semibold transition"
          >
            <Globe className="w-3.5 h-3.5" />
            {language === 'en' ? 'తెలుగు' : 'EN'}
          </button>

          {/* Notifications */}
          <div className="relative">
            <button
              onClick={() => {
                setShowNotifs(!showNotifs);
                if (!showNotifs) markNotificationsRead();
              }}
              className="relative p-2 rounded-lg bg-emerald-700 hover:bg-emerald-600 transition"
              aria-label="Notifications"
            >
              <Bell className="w-4 h-4" />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-amber-400 text-emerald-950 text-[10px] font-bold flex items-center justify-center">
                  {unreadCount}
                </span>
              )}
            </button>

            {showNotifs && (
              <div className="absolute right-0 mt-2 w-72 sm:w-80 bg-white text-stone-900 rounded-xl shadow-xl border border-stone-200 p-3 z-50">
                <div className="flex items-center justify-between pb-2 border-b border-stone-100">
                  <span className="font-semibold text-sm">Notifications</span>
                  <button
                    onClick={() => setShowNotifs(false)}
                    className="text-xs text-stone-500 hover:text-stone-800"
                  >
                    Close
                  </button>
                </div>
                <div className="max-h-64 overflow-y-auto divide-y divide-stone-100">
                  {notifications.length === 0 ? (
                    <p className="text-xs text-stone-500 py-4 text-center">No notifications</p>
                  ) : (
                    notifications.map((n) => (
                      <div key={n.id} className="py-2.5">
                        <p className="text-xs font-semibold text-stone-800">{n.title}</p>
                        <p className="text-xs text-stone-600 mt-0.5">{n.message}</p>
                        <span className="text-[10px] text-stone-400">{n.timestamp}</span>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}
          </div>

          {isAuthenticated ? (
            <div className="flex items-center gap-1.5">
              <div
                className="hidden sm:flex items-center gap-1.5 bg-emerald-950/50 px-2.5 py-1 rounded-full border border-emerald-700"
                title={userName}
              >
                <span className="w-5 h-5 rounded-full bg-orange-500 text-white text-[10px] font-bold flex items-center justify-center">
                  {userName.charAt(0).toUpperCase()}
                </span>
                <span className="text-xs font-medium text-emerald-100 max-w-[90px] truncate">
                  {userName}
                </span>
              </div>
              <button
                onClick={logout}
                className="p-2 rounded-lg bg-emerald-700 hover:bg-emerald-600 transition"
                title="Sign out to test OTP Login"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <span className="inline-flex items-center gap-1 text-xs bg-amber-400 text-emerald-950 px-2 py-1 rounded-lg font-semibold">
              <LogIn className="w-3.5 h-3.5" /> Login
            </span>
          )}
        </div>
      </div>

      {/* Role Switcher Bar */}
      <div className="bg-emerald-900/70 border-t border-emerald-700/60">
        <div className="max-w-6xl mx-auto px-3 py-1.5 flex items-center gap-1.5 overflow-x-auto no-scrollbar">
          <span className="text-[11px] text-emerald-200 font-medium shrink-0 mr-1">
            {t.selectRole}:
          </span>
          {roles.map((r) => (
            <button
              key={r.id}
              onClick={() => setRole(r.id)}
              className={`px-3 py-1 rounded-full text-xs font-semibold shrink-0 transition ${
                role === r.id
                  ? 'bg-amber-400 text-emerald-950 shadow-sm'
                  : 'bg-emerald-800/80 text-emerald-100 hover:bg-emerald-700'
              }`}
            >
              {r.label}
            </button>
          ))}
        </div>
      </div>
    </header>
  );
};
