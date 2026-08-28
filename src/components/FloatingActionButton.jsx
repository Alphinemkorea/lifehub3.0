import React from 'react';
import {
  Plus,
  Activity,
  Wallet,
  GraduationCap,
  Briefcase,
  Target,
  Users,
  Calendar,
  BookMarked,
  Sparkles,
  Link as LinkIcon,
  BarChart3,
  Settings
} from 'lucide-react';

export const FloatingActionButton = ({ activeTab, onClick }) => {
  const getTabConfig = (tab) => {
    switch (tab) {
      case 'health':
        return {
          label: 'Log Health & Workouts',
          shortLabel: 'Health',
          icon: Activity,
          bgClass: 'bg-rose-600 hover:bg-rose-700 text-white shadow-rose-900/20',
          badgeText: 'Health Data',
        };
      case 'finance':
        return {
          label: 'Add Transaction / Goal',
          shortLabel: 'Finance',
          icon: Wallet,
          bgClass: 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-emerald-900/20',
          badgeText: 'Finance Data',
        };
      case 'education':
        return {
          label: 'Add Module / Project',
          shortLabel: 'Education',
          icon: GraduationCap,
          bgClass: 'bg-blue-600 hover:bg-blue-700 text-white shadow-blue-900/20',
          badgeText: 'Academic Data',
        };
      case 'career':
        return {
          label: 'Add Job Application',
          shortLabel: 'Career',
          icon: Briefcase,
          bgClass: 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-indigo-900/20',
          badgeText: 'Career Data',
        };
      case 'goals':
        return {
          label: 'Add Goal, Habit or Task',
          shortLabel: 'Goals',
          icon: Target,
          bgClass: 'bg-amber-600 hover:bg-amber-700 text-white shadow-amber-900/20',
          badgeText: 'Goals & Habits',
        };
      case 'social':
        return {
          label: 'New Memory / Contact',
          shortLabel: 'Social',
          icon: Users,
          bgClass: 'bg-purple-600 hover:bg-purple-700 text-white shadow-purple-900/20',
          badgeText: 'Social & Journal',
        };
      case 'calendar':
        return {
          label: 'Schedule Event',
          shortLabel: 'Event',
          icon: Calendar,
          bgClass: 'bg-sky-600 hover:bg-sky-700 text-white shadow-sky-900/20',
          badgeText: 'Calendar Event',
        };
      case 'review':
      case 'reviews':
        return {
          label: 'Record Weekly Review',
          shortLabel: 'Review',
          icon: BookMarked,
          bgClass: 'bg-teal-600 hover:bg-teal-700 text-white shadow-teal-900/20',
          badgeText: 'Weekly Review',
        };
      case 'analytics':
        return {
          label: 'Add Milestone Target',
          shortLabel: 'Target',
          icon: BarChart3,
          bgClass: 'bg-slate-800 hover:bg-slate-900 text-white shadow-slate-900/20',
          badgeText: 'Analytics',
        };
      case 'ai':
        return {
          label: 'Ask LifeHub AI',
          shortLabel: 'AI',
          icon: Sparkles,
          bgClass: 'bg-purple-700 hover:bg-purple-800 text-white shadow-purple-900/20',
          badgeText: 'AI Prompt',
        };
      case 'settings':
        return {
          label: 'Profile Settings',
          shortLabel: 'Settings',
          icon: Settings,
          bgClass: 'bg-slate-700 hover:bg-slate-800 text-white shadow-slate-900/20',
          badgeText: 'Settings',
        };
      case 'home':
      default:
        return {
          label: 'Quick Capture',
          shortLabel: 'Capture',
          icon: Plus,
          bgClass: 'bg-slate-900 hover:bg-slate-800 text-white shadow-slate-900/30',
          badgeText: 'Quick Capture',
        };
    }
  };

  const config = getTabConfig(activeTab);
  const Icon = config.icon;

  return (
    <div className="fixed bottom-14 sm:bottom-6 right-3 sm:right-6 z-40 flex items-center">
      <button
        onClick={onClick}
        id="global-contextual-plus-btn"
        className={`flex items-center gap-2 px-3.5 py-2.5 sm:px-4 sm:py-3 rounded-full font-bold text-xs sm:text-sm shadow-lg hover:shadow-xl transition-all duration-200 active:scale-95 border border-white/20 select-none ${config.bgClass}`}
        title={`Add ${config.badgeText} for current page`}
        aria-label={`Add ${config.badgeText}`}
      >
        <div className="w-5 h-5 rounded-full bg-white/25 flex items-center justify-center shrink-0">
          <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
        </div>
        <span className="tracking-tight hidden sm:inline">{config.label}</span>
        <span className="tracking-tight sm:hidden">{config.shortLabel}</span>
      </button>
    </div>
  );
};
