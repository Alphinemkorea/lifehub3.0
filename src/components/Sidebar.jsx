import React from 'react';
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
  Settings,
  Flame,
  Sliders
} from 'lucide-react';
import { LifeHubLogo } from './LifeHubLogo.jsx';

export const Sidebar = ({
  activeTab,
  setActiveTab,
  user,
  pendingAISuggestionsCount = 0,
  devStreakDays = 0,
  onOpenCustomizer,
}) => {
  const enabled = user?.enabledModules || ['education', 'finance', 'health', 'goals', 'career', 'social', 'calendar', 'analytics', 'ai'];

  const allLifeNav = [
    { id: 'health', label: 'Health', icon: Activity, tagColor: 'text-rose-500 dark:text-rose-400' },
    { id: 'finance', label: 'Finance', icon: Wallet, tagColor: 'text-emerald-600 dark:text-emerald-400' },
    { id: 'education', label: 'Education', icon: GraduationCap, tagColor: 'text-blue-600 dark:text-blue-400' },
    { id: 'career', label: 'Career', icon: Briefcase, tagColor: 'text-indigo-600 dark:text-indigo-400' },
    { id: 'social', label: 'Social & Journal', icon: Users, tagColor: 'text-purple-600 dark:text-purple-400' },
  ];

  const allPlanNav = [
    { id: 'goals', label: 'Goals & Habits', icon: Target },
    { id: 'calendar', label: 'Calendar', icon: Calendar },
  ];

  const allInsightsNav = [
    { id: 'analytics', label: 'Analytics', icon: BarChart3 },
    {
      id: 'ai',
      label: 'LifeHub AI',
      icon: Sparkles,
      badge: pendingAISuggestionsCount > 0 ? `${pendingAISuggestionsCount}` : null,
      badgeColor: 'bg-sky-100 dark:bg-sky-950/60 text-sky-700 dark:text-sky-300 border border-sky-200 dark:border-sky-800',
    },
  ];

  // Filter based on user configuration
  const lifeNav = allLifeNav.filter((item) => enabled.includes(item.id));
  const planNav = allPlanNav.filter((item) => enabled.includes(item.id));
  const insightsNav = allInsightsNav.filter((item) => item.id === 'analytics' || enabled.includes(item.id));

  return (
    <aside className="w-60 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-r border-slate-200/90 dark:border-slate-800 flex flex-col justify-between hidden md:flex min-h-screen sticky top-0 h-screen overflow-y-auto select-none transition-colors duration-150">
      <div>
        {/* Brand Header with Official LifeHub Logo */}
        <div className="p-4 sm:p-5 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
          <div
            onClick={() => setActiveTab('home')}
            className="flex items-center cursor-pointer group transition-opacity hover:opacity-90"
            title="LifeHub Home"
          >
            <LifeHubLogo size="sm" showText={true} />
          </div>
        </div>

        {/* Navigation Sections */}
        <div className="p-3 space-y-4">
          {/* Home */}
          <div>
            <button
              onClick={() => setActiveTab('home')}
              className={`w-full flex items-center gap-3 px-3 py-2 rounded-xl font-medium text-xs transition-all text-left ${
                activeTab === 'home'
                  ? 'bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white font-bold border border-slate-200/80 dark:border-slate-700 shadow-2xs'
                  : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/50 hover:text-slate-900 dark:hover:text-slate-200'
              }`}
            >
              <Home className={`w-4 h-4 ${activeTab === 'home' ? 'text-sky-600 dark:text-sky-400' : 'text-slate-400 dark:text-slate-500'}`} />
              <span>Home</span>
            </button>
          </div>

          {/* LIFE SECTION */}
          {lifeNav.length > 0 && (
            <div>
              <p className="px-3 text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-1.5">
                Life
              </p>
              <div className="space-y-0.5">
                {lifeNav.map((item) => {
                  const Icon = item.icon;
                  const isActive = activeTab === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => setActiveTab(item.id)}
                      className={`w-full flex items-center gap-3 px-3 py-1.5 rounded-xl font-medium text-xs transition-all text-left ${
                        isActive
                          ? 'bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white font-bold border border-slate-200/80 dark:border-slate-700 shadow-2xs'
                          : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/50 hover:text-slate-900 dark:hover:text-slate-200'
                      }`}
                    >
                      <Icon className={`w-4 h-4 ${isActive ? 'text-slate-900 dark:text-white' : item.tagColor || 'text-slate-400'}`} />
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* PLAN SECTION */}
          {planNav.length > 0 && (
            <div>
              <p className="px-3 text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-1.5">
                Plan
              </p>
              <div className="space-y-0.5">
                {planNav.map((item) => {
                  const Icon = item.icon;
                  const isActive = activeTab === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => setActiveTab(item.id)}
                      className={`w-full flex items-center gap-3 px-3 py-1.5 rounded-xl font-medium text-xs transition-all text-left ${
                        isActive
                          ? 'bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white font-bold border border-slate-200/80 dark:border-slate-700 shadow-2xs'
                          : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/50 hover:text-slate-900 dark:hover:text-slate-200'
                      }`}
                    >
                      <Icon className={`w-4 h-4 ${isActive ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-400 dark:text-slate-500'}`} />
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* INSIGHTS SECTION */}
          <div>
            <p className="px-3 text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-1.5">
              Insights
            </p>
            <div className="space-y-0.5">
              {insightsNav.map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => setActiveTab(item.id)}
                    className={`w-full flex items-center justify-between px-3 py-1.5 rounded-xl font-medium text-xs transition-all text-left ${
                      isActive
                        ? 'bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white font-bold border border-slate-200/80 dark:border-slate-700 shadow-2xs'
                        : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/50 hover:text-slate-900 dark:hover:text-slate-200'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <Icon className={`w-4 h-4 ${isActive ? 'text-sky-600 dark:text-sky-400' : 'text-slate-400 dark:text-slate-500'}`} />
                      <span>{item.label}</span>
                    </div>
                    {item.badge && (
                      <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full ${item.badgeColor}`}>
                        {item.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Footer Info */}
      <div className="p-3 border-t border-slate-100 dark:border-slate-800 space-y-1.5">
        {onOpenCustomizer && (
          <button
            onClick={onOpenCustomizer}
            className="w-full flex items-center gap-3 px-3 py-1.5 rounded-xl text-xs font-medium text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/50 hover:text-slate-900 dark:hover:text-slate-200 transition-all text-left"
            title="Adjust LifeHub features"
          >
            <Sliders className="w-4 h-4 text-sky-500" />
            <span>Customize Pillars</span>
          </button>
        )}

        <button
          onClick={() => setActiveTab('settings')}
          className={`w-full flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-medium transition-all text-left ${
            activeTab === 'settings'
              ? 'bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white font-bold'
              : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/50 hover:text-slate-900 dark:hover:text-slate-200'
          }`}
        >
          <Settings className="w-4 h-4 text-slate-400 dark:text-slate-500" />
          <span>Settings & Profiles</span>
        </button>

        {devStreakDays > 0 && (
          <div className="flex items-center justify-between px-3 py-2 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-200/80 dark:border-slate-800 text-[11px] text-slate-500 dark:text-slate-400">
            <div className="flex items-center gap-2">
              <Flame className="w-3.5 h-3.5 text-amber-500" />
              <span>Streak</span>
            </div>
            <span className="font-bold text-slate-700 dark:text-slate-200">{devStreakDays} Days</span>
          </div>
        )}
      </div>
    </aside>
  );
};
