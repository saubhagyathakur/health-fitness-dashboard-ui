import React, { useState } from 'react';
import { Bell, CheckCheck, Menu, Search, User } from 'lucide-react';
import type { NavSection, NotificationItem } from '../types/health';

interface TopBarProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  notifications: NotificationItem[];
  onMarkAllRead: () => void;
  onOpenMobileMenu: () => void;
  onNavigate: (section: NavSection) => void;
  searchResults: { label: string; category: string; section: NavSection }[];
}

export const TopBar: React.FC<TopBarProps> = ({
  searchQuery,
  onSearchChange,
  notifications,
  onMarkAllRead,
  onOpenMobileMenu,
  onNavigate,
  searchResults,
}) => {
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const unreadCount = notifications.filter((n) => n.unread).length;

  return (
    <header className="relative z-30 flex items-center justify-between gap-3">
      <div className="flex flex-1 items-center gap-3">
        <button
          type="button"
          onClick={onOpenMobileMenu}
          className="flex h-10 w-10 items-center justify-center rounded-2xl bg-white/90 text-slate-700 shadow-xs border border-white lg:hidden"
          aria-label="Open navigation"
        >
          <Menu className="h-5 w-5" />
        </button>

        {/* Search Input */}
        <div className="relative w-full max-w-xl">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search workouts, meals, or health tips..."
            className="w-full rounded-full bg-white/90 py-2.5 pl-11 pr-4 text-[13.5px] text-slate-700 placeholder:text-slate-400 shadow-[0_6px_20px_-8px_rgba(91,68,168,0.14)] border border-white/95 outline-none transition-all focus:ring-2 focus:ring-violet-300"
          />

          {/* Quick search results dropdown */}
          {searchQuery.trim().length > 0 && (
            <div className="absolute left-0 right-0 top-12 z-40 rounded-2xl bg-white p-2 shadow-xl border border-violet-100">
              {searchResults.length === 0 ? (
                <p className="px-3 py-2 text-xs text-slate-500">
                  No matching workouts, meals, or tips found.
                </p>
              ) : (
                <ul className="max-h-56 overflow-y-auto divide-y divide-slate-100">
                  {searchResults.map((res, idx) => (
                    <li key={`${res.label}-${idx}`}>
                      <button
                        type="button"
                        onClick={() => {
                          onNavigate(res.section);
                          onSearchChange('');
                        }}
                        className="flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-xs hover:bg-violet-50 transition-colors"
                      >
                        <span className="font-semibold text-slate-800">{res.label}</span>
                        <span className="rounded-full bg-violet-100 px-2 py-0.5 text-[10px] font-semibold text-violet-700">
                          {res.category}
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Right Actions */}
      <div className="flex items-center gap-2.5">
        {/* Notifications */}
        <div className="relative">
          <button
            type="button"
            onClick={() => {
              setNotifOpen((prev) => !prev);
              setProfileOpen(false);
            }}
            className="relative flex h-10 w-10 items-center justify-center rounded-full bg-white/95 text-violet-600 shadow-sm border border-white transition-transform hover:scale-105"
            aria-label="Notifications"
          >
            <Bell className="h-[18px] w-[18px]" />
            {unreadCount > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-rose-500 text-[10px] font-bold text-white ring-2 ring-white">
                {unreadCount}
              </span>
            )}
          </button>

          {notifOpen && (
            <div className="absolute right-0 top-12 z-40 w-80 rounded-2xl bg-white p-3.5 shadow-xl border border-violet-100">
              <div className="mb-2.5 flex items-center justify-between">
                <span className="text-xs font-bold text-slate-800">Notifications</span>
                <button
                  type="button"
                  onClick={onMarkAllRead}
                  className="inline-flex items-center gap-1 text-[11px] font-semibold text-violet-600 hover:text-violet-800"
                >
                  <CheckCheck className="h-3.5 w-3.5" />
                  Mark all read
                </button>
              </div>
              <div className="space-y-2">
                {notifications.map((n) => (
                  <div
                    key={n.id}
                    className={`rounded-xl p-2.5 text-xs transition-colors ${
                      n.unread ? 'bg-violet-50/80 text-slate-800' : 'bg-slate-50 text-slate-500'
                    }`}
                  >
                    <p className="font-medium leading-snug">{n.title}</p>
                    <span className="mt-1 block text-[10px] text-slate-400">{n.time}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* User Avatar */}
        <div className="relative">
          <button
            type="button"
            onClick={() => {
              setProfileOpen((prev) => !prev);
              setNotifOpen(false);
            }}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-violet-500 to-purple-600 text-white shadow-md shadow-violet-500/25 ring-2 ring-white transition-transform hover:scale-105"
            aria-label="User Profile"
          >
            <User className="h-[18px] w-[18px]" />
          </button>

          {profileOpen && (
            <div className="absolute right-0 top-12 z-40 w-56 rounded-2xl bg-white p-3.5 shadow-xl border border-violet-100">
              <div className="border-b border-slate-100 pb-2.5">
                <p className="text-sm font-bold text-slate-900">Alex Morgan</p>
                <p className="text-xs text-slate-500">Pro Member · Daily Streak 14d</p>
              </div>
              <div className="mt-2 space-y-1">
                <button
                  type="button"
                  onClick={() => {
                    onNavigate('goals');
                    setProfileOpen(false);
                  }}
                  className="block w-full rounded-xl px-2.5 py-1.5 text-left text-xs font-medium text-slate-700 hover:bg-violet-50"
                >
                  My Fitness Goals
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onNavigate('settings');
                    setProfileOpen(false);
                  }}
                  className="block w-full rounded-xl px-2.5 py-1.5 text-left text-xs font-medium text-slate-700 hover:bg-violet-50"
                >
                  Account & Preferences
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
