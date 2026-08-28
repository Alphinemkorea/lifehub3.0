import React, { useState } from 'react';
import {
  Home,
  Wallet,
  GraduationCap,
  Briefcase,
  Activity,
  Users,
  Target,
  Calendar,
  Sparkles,
  BarChart3,
  Grid,
  X,
  Settings
} from 'lucide-react';

export const MobileNav = ({ activeTab, setActiveTab, user }) => {
  const [showMoreMenu, setShowMoreMenu] = useState(false);
  const enabled = user?.enabledModules || ['education', 'finance', 'health', 'goals', 'career', 'social', 'calendar', 'analytics', 'ai'];

  const allModules = [
    { id: 'home', label: 'Home', icon: Home, section: 'core' },
    { id: 'health', label: 'Health', icon: Activity, section: 'life' },
    { id: 'finance', label: 'Finance', icon: Wallet, section: 'life' },
    { id: 'education', label: 'Education', icon: GraduationCap, section: 'life' },
    { id: 'career', label: 'Career', icon: Briefcase, section: 'life' },
    { id: 'social', label: 'Social & Journal', icon: Users, section: 'life' },
    { id: 'goals', label: 'Goals & Habits', icon: Target, section: 'plan' },
    { id: 'calendar', label: 'Calendar', icon: Calendar, section: 'plan' },
    { id: 'analytics', label: 'Analytics', icon: BarChart3, section: 'insights' },
    { id: 'ai', label: 'LifeHub AI', icon: Sparkles, section: 'insights' },
    { id: 'settings', label: 'Settings', icon: Settings, section: 'insights' },
  ];

  // Primary 4 tabs for bottom bar (Home + first 3 enabled) + More button
  const enabledFiltered = allModules.filter((m) => m.id === 'home' || m.id === 'settings' || enabled.includes(m.id));
  const primaryBottomTabs = enabledFiltered.slice(0, 4);

  const handleSelect = (id) => {
    if (id === 'more') {
      setShowMoreMenu(true);
      return;
    }
    setActiveTab(id);
    setShowMoreMenu(false);
  };

  return (
    <>
      {/* Drawer overlay for "More" menu */}
      {showMoreMenu && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 dark:bg-black/80 backdrop-blur-xs flex flex-col justify-end">
          <div className="bg-white dark:bg-slate-900 rounded-t-3xl p-5 space-y-4 shadow-2xl border-t border-slate-100 dark:border-slate-800 max-h-[80vh] overflow-y-auto animate-in slide-in-from-bottom duration-200">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
              <span className="font-bold text-slate-900 dark:text-slate-100 text-sm">All LifeHub Modules</span>
              <button
                onClick={() => setShowMoreMenu(false)}
                className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 flex items-center justify-center hover:bg-slate-200 dark:hover:bg-slate-700"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2 text-xs font-semibold">
              {enabledFiltered.map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleSelect(item.id)}
                    className={`p-3 rounded-2xl border flex items-center gap-3 transition-all ${
                      isActive
                        ? 'bg-slate-900 dark:bg-slate-800 border-slate-900 dark:border-slate-700 text-white font-bold'
                        : 'bg-slate-50 dark:bg-slate-800/50 border-slate-100 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                    }`}
                  >
                    <Icon className="w-4 h-4 shrink-0" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Floating Bottom Nav */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-t border-slate-200/80 dark:border-slate-800 px-3 py-2">
        <div className="flex items-center justify-around">
          {primaryBottomTabs.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleSelect(item.id)}
                className={`flex flex-col items-center gap-1 py-1 px-3 rounded-xl transition-all ${
                  isActive
                    ? 'text-sky-600 dark:text-sky-400 font-bold scale-105'
                    : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="text-[10px] tracking-tight">{item.label}</span>
              </button>
            );
          })}

          <button
            onClick={() => handleSelect('more')}
            className="flex flex-col items-center gap-1 py-1 px-3 rounded-xl text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 transition-all"
          >
            <Grid className="w-5 h-5" />
            <span className="text-[10px] tracking-tight">More</span>
          </button>
        </div>
      </nav>
    </>
  );
};
