import React from 'react';
import {
  BarChart3,
  Flame,
  Activity,
  Wallet,
  Sparkles
} from 'lucide-react';

export const AnalyticsModule = ({ data }) => {
  const safeFocusItems = data?.focusItems || [];
  const safeHabits = data?.habits || [];
  const safeSavingsGoals = data?.savingsGoals || [];
  const safeDailyLogs = data?.dailyHealthLogs || [];

  const completedTasks = safeFocusItems.filter((i) => i.completed).length;
  const totalTasks = safeFocusItems.length;
  const taskCompletionRate = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  const totalSaved = safeSavingsGoals.reduce((sum, g) => sum + (g.currentAmount || 0), 0);
  const totalSavingsTarget = safeSavingsGoals.reduce((sum, g) => sum + (g.targetAmount || 0), 0);
  const savingsRate = totalSavingsTarget > 0 ? Math.round((totalSaved / totalSavingsTarget) * 100) : 0;

  const avgSleep =
    safeDailyLogs.length > 0
      ? (safeDailyLogs.reduce((sum, l) => sum + (l.sleepHours || 0), 0) / safeDailyLogs.length).toFixed(1)
      : '7.5';

  const currency = data?.user?.currencySymbol || 'KSh';

  return (
    <div className="space-y-5 pb-10 max-w-5xl mx-auto">
      {/* 1. Header */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 rounded-2xl p-4 sm:p-5 shadow-2xs flex items-center justify-between gap-3 transition-colors">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-violet-50 dark:bg-violet-950/40 text-violet-600 dark:text-violet-400 flex items-center justify-center font-bold">
            <BarChart3 className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">Analytics & Consistency</h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">Overview of productivity, finances, and habits.</p>
          </div>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
        <div className="bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 rounded-2xl p-4 shadow-2xs space-y-1.5 transition-colors">
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400">
            <span className="text-xs font-semibold">Focus Tasks</span>
            <Sparkles className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
          </div>
          <div className="text-2xl font-black text-slate-900 dark:text-slate-100">{taskCompletionRate}%</div>
          <p className="text-[11px] text-emerald-600 dark:text-emerald-400 font-medium">
            {completedTasks} of {totalTasks} focus items done
          </p>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 rounded-2xl p-4 shadow-2xs space-y-1.5 transition-colors">
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400">
            <span className="text-xs font-semibold">Savings Pacing</span>
            <Wallet className="w-4 h-4 text-teal-600 dark:text-teal-400" />
          </div>
          <div className="text-2xl font-black text-slate-900 dark:text-slate-100">{savingsRate}%</div>
          <p className="text-[11px] text-teal-600 dark:text-teal-400 font-medium">
            {currency} {totalSaved.toLocaleString()} total saved
          </p>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 rounded-2xl p-4 shadow-2xs space-y-1.5 transition-colors">
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400">
            <span className="text-xs font-semibold">Avg Sleep</span>
            <Activity className="w-4 h-4 text-purple-600 dark:text-purple-400" />
          </div>
          <div className="text-2xl font-black text-slate-900 dark:text-slate-100">{avgSleep} hrs</div>
          <p className="text-[11px] text-purple-600 dark:text-purple-400 font-medium">Restful sleep average</p>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 rounded-2xl p-4 shadow-2xs space-y-1.5 transition-colors">
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400">
            <span className="text-xs font-semibold">Routine Streak</span>
            <Flame className="w-4 h-4 text-amber-600 dark:text-amber-400" />
          </div>
          <div className="text-2xl font-black text-slate-900 dark:text-slate-100">{data?.integrations?.devStreakDays || 0} Days</div>
          <p className="text-[11px] text-amber-600 dark:text-amber-400 font-medium">Active daily streak</p>
        </div>
      </div>

      {/* Pillar Breakdown Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 rounded-2xl p-4 sm:p-5 shadow-2xs space-y-3.5 transition-colors">
          <h3 className="font-bold text-slate-900 dark:text-slate-100 text-sm">Life Pillars Balance</h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">Distribution of attention and focus across pillars.</p>

          <div className="space-y-3 pt-1">
            <div>
              <div className="flex justify-between text-xs font-semibold mb-1">
                <span className="text-slate-700 dark:text-slate-300">Education & Technical Skills</span>
                <span className="text-blue-600 dark:text-blue-400 font-bold">85%</span>
              </div>
              <div className="w-full bg-slate-100 dark:bg-slate-800 h-2 rounded-full overflow-hidden">
                <div className="bg-blue-600 h-full rounded-full" style={{ width: '85%' }} />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs font-semibold mb-1">
                <span className="text-slate-700 dark:text-slate-300">Health & Physical Consistency</span>
                <span className="text-rose-600 dark:text-rose-400 font-bold">78%</span>
              </div>
              <div className="w-full bg-slate-100 dark:bg-slate-800 h-2 rounded-full overflow-hidden">
                <div className="bg-rose-500 h-full rounded-full" style={{ width: '78%' }} />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs font-semibold mb-1">
                <span className="text-slate-700 dark:text-slate-300">Financial Management & Savings</span>
                <span className="text-emerald-600 dark:text-emerald-400 font-bold">90%</span>
              </div>
              <div className="w-full bg-slate-100 dark:bg-slate-800 h-2 rounded-full overflow-hidden">
                <div className="bg-emerald-600 h-full rounded-full" style={{ width: '90%' }} />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs font-semibold mb-1">
                <span className="text-slate-700 dark:text-slate-300">Social Connections & Inner Circle</span>
                <span className="text-purple-600 dark:text-purple-400 font-bold">70%</span>
              </div>
              <div className="w-full bg-slate-100 dark:bg-slate-800 h-2 rounded-full overflow-hidden">
                <div className="bg-purple-600 h-full rounded-full" style={{ width: '70%' }} />
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 rounded-2xl p-4 sm:p-5 shadow-2xs space-y-3.5 transition-colors">
          <h3 className="font-bold text-slate-900 dark:text-slate-100 text-sm">Key Insights & Consistency</h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">Patterns recognized across your logged activities.</p>

          <div className="space-y-2.5">
            <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-700/60 text-xs text-slate-700 dark:text-slate-300 space-y-0.5 transition-colors">
              <span className="font-bold text-slate-900 dark:text-slate-100 text-xs">Peak Productivity Window</span>
              <p className="text-slate-600 dark:text-slate-400">Highest task completion and study sessions occur during morning hours (9:00 AM - 1:00 PM).</p>
            </div>

            <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-700/60 text-xs text-slate-700 dark:text-slate-300 space-y-0.5 transition-colors">
              <span className="font-bold text-slate-900 dark:text-slate-100 text-xs">Habit Pacing</span>
              <p className="text-slate-600 dark:text-slate-400">Consistent hydration and daily physical activity correlate with higher focus scores.</p>
            </div>

            <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-700/60 text-xs text-slate-700 dark:text-slate-300 space-y-0.5 transition-colors">
              <span className="font-bold text-slate-900 dark:text-slate-100 text-xs">Savings Progress</span>
              <p className="text-slate-600 dark:text-slate-400">Tracking expenses regularly keeps your monthly savings pacing aligned with targets.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
