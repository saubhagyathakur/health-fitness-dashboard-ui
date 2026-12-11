import React from 'react';
import {
  Apple,
  ArrowRight,
  BarChart3,
  CalendarDays,
  Dumbbell,
  Home,
  Settings,
  Sparkles,
  Target,
  X,
} from 'lucide-react';
import type { NavSection } from '../types/health';
import { BrandHeartLogo, SmartwatchIllustration } from './Illustrations';

interface SidebarProps {
  activeSection: NavSection;
  onSelectSection: (section: NavSection) => void;
  onGetStarted: () => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

const NAV_ITEMS: {
  id: NavSection;
  label: string;
  icon: React.FC<{ className?: string }>;
  iconColor: string;
}[] = [
  { id: 'dashboard', label: 'Dashboard', icon: Home, iconColor: 'text-violet-600' },
  { id: 'workouts', label: 'Workouts', icon: Dumbbell, iconColor: 'text-indigo-500' },
  { id: 'nutrition', label: 'Nutrition', icon: Apple, iconColor: 'text-rose-500' },
  { id: 'progress', label: 'Progress', icon: BarChart3, iconColor: 'text-blue-500' },
  { id: 'goals', label: 'Goals', icon: Target, iconColor: 'text-purple-500' },
  { id: 'plans', label: 'Plans', icon: CalendarDays, iconColor: 'text-amber-500' },
  { id: 'insights', label: 'Insights', icon: Sparkles, iconColor: 'text-fuchsia-500' },
  { id: 'settings', label: 'Settings', icon: Settings, iconColor: 'text-slate-500' },
];

export const Sidebar: React.FC<SidebarProps> = ({
  activeSection,
  onSelectSection,
  onGetStarted,
  mobileOpen,
  onCloseMobile,
}) => {
  const sidebarBody = (
    <aside className="flex h-full w-[228px] flex-col justify-between rounded-[28px] bg-white/90 px-4 py-6 shadow-[0_14px_38px_-12px_rgba(91,68,168,0.14)] backdrop-blur-xl border border-white/95">
      <div>
        {/* Brand Header */}
        <div className="mb-7 flex items-center justify-between px-2">
          <button
            type="button"
            onClick={() => {
              onSelectSection('dashboard');
              onCloseMobile();
            }}
            className="flex items-center gap-2.5 text-left group"
          >
            <BrandHeartLogo className="h-10 w-10 shrink-0 transition-transform duration-200 group-hover:scale-105" />
            <div className="leading-tight">
              <span className="block text-[17px] font-extrabold tracking-tight text-slate-900">
                Health
              </span>
              <span className="block text-[17px] font-extrabold tracking-tight text-slate-900">
                Tracker
              </span>
            </div>
          </button>

          <button
            type="button"
            onClick={onCloseMobile}
            className="rounded-xl p-1.5 text-slate-400 hover:bg-violet-50 hover:text-slate-700 lg:hidden"
            aria-label="Close navigation"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Navigation Links */}
        <nav className="space-y-1.5" aria-label="Main Navigation">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  onSelectSection(item.id);
                  onCloseMobile();
                }}
                className={`flex w-full items-center gap-3 rounded-2xl px-3.5 py-2.5 text-[14px] font-semibold transition-all duration-150 ${
                  isActive
                    ? 'bg-gradient-to-r from-violet-100 via-purple-50 to-fuchsia-50 text-violet-800 shadow-sm ring-1 ring-violet-200/70'
                    : 'text-slate-600 hover:bg-violet-50/60 hover:text-slate-900'
                }`}
              >
                <span
                  className={`flex h-7 w-7 items-center justify-center rounded-xl transition-colors ${
                    isActive ? 'bg-white shadow-xs' : 'bg-transparent'
                  }`}
                >
                  <Icon
                    className={`h-[17px] w-[17px] ${
                      isActive ? 'text-violet-600' : item.iconColor
                    }`}
                  />
                </span>
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Bottom Smartwatch Promo Card */}
      <div className="mt-6 rounded-3xl bg-gradient-to-b from-violet-50/90 via-purple-50/70 to-white p-4 text-center border border-violet-100/80 shadow-inner">
        <div className="mx-auto -mt-1 mb-1 flex justify-center">
          <SmartwatchIllustration className="h-28 w-24 drop-shadow-md" />
        </div>
        <div className="space-y-0.5 text-[13.5px] font-bold leading-snug text-slate-800">
          <p>Track</p>
          <p>Move</p>
          <p>Eat</p>
          <p>Improve</p>
        </div>
        <button
          type="button"
          onClick={() => {
            onGetStarted();
            onCloseMobile();
          }}
          className="mt-3.5 inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-gradient-to-r from-violet-600 to-purple-500 px-4 py-2 text-[12.5px] font-semibold text-white shadow-md shadow-violet-500/25 transition-all hover:brightness-105 active:scale-[0.98]"
        >
          <span>Get Started</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </div>
    </aside>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <div className="hidden lg:block lg:shrink-0">{sidebarBody}</div>

      {/* Mobile Drawer Overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-slate-900/30 backdrop-blur-xs"
            onClick={onCloseMobile}
          />
          <div className="relative z-10 p-3">{sidebarBody}</div>
        </div>
      )}
    </>
  );
};
