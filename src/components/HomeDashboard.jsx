import React, { useState } from 'react';
import {
  Wallet,
  GraduationCap,
  Activity,
  CheckSquare,
  Square,
  Plus,
  Trash2,
  Sparkles,
  ArrowUpRight,
  Clock,
  Laptop,
  Target,
  Flame,
  Calendar
} from 'lucide-react';
import { DashboardCalendarWidget } from './DashboardCalendarWidget.jsx';
import { LifeScoreWidget } from './LifeScoreWidget.jsx';

export const HomeDashboard = ({
  data,
  onToggleFocus,
  onAddFocus,
  onDeleteFocus,
  onNavigateTab,
  onAcceptAISuggestion,
  onIgnoreAISuggestion,
  onOpenLifeScore,
  onOpenTrophyCase,
  onOpenCommandPalette,
  onOpenBackup,
}) => {
  const [newFocusText, setNewFocusText] = useState('');
  const [newFocusArea, setNewFocusArea] = useState('education');

  const safeSavingsGoals = data?.savingsGoals || [];
  const safeProjects = data?.academicProjects || [];
  const safeAISuggestions = data?.aiSuggestions || [];
  const safeFocusItems = data?.focusItems || [];
  const safeActivities = data?.recentActivities || data?.workoutLogs || [];
  const safeAssignments = data?.academicAssignments || [];
  const safeEvents = data?.events || data?.calendarEvents || [];

  const totalSaved = safeSavingsGoals.reduce((sum, g) => sum + (g.currentAmount || 0), 0);
  const activeGoal = safeSavingsGoals[0];
  const goalPercent = activeGoal && activeGoal.targetAmount > 0 
    ? Math.min(100, Math.round((activeGoal.currentAmount / activeGoal.targetAmount) * 100)) 
    : 0;

  const currentWeight = data?.healthProfile?.weightKg || null;
  const workoutsThisWeek = safeActivities.length;

  // Single consolidated AI Insight or clean starter prompt
  const pendingAISuggestions = safeAISuggestions.filter((s) => s.status === 'pending');
  const primaryInsight = pendingAISuggestions[0] || null;

  const handleAddFocusSubmit = (e) => {
    e.preventDefault();
    if (!newFocusText.trim()) return;
    onAddFocus(newFocusText.trim(), newFocusArea);
    setNewFocusText('');
  };

  // Combine real upcoming assignments or events
  const upcomingItems = [
    ...safeAssignments
      .filter((a) => a.status !== 'completed')
      .slice(0, 3)
      .map((a) => ({
        id: a.id,
        title: a.title,
        subtitle: a.courseName || 'Assignment',
        due: a.dueDate || 'Upcoming',
        tab: 'education',
      })),
    ...safeEvents.slice(0, 3).map((ev) => ({
      id: ev.id,
      title: ev.title,
      subtitle: 'Calendar Event',
      due: ev.date || 'Scheduled',
      tab: 'calendar',
    })),
  ].slice(0, 3);

  return (
    <div className="space-y-4 sm:space-y-5 pb-6 max-w-5xl mx-auto">
      {/* 0. Unified Life Score, Gamification & Spotlight Hub */}
      <LifeScoreWidget
        data={data}
        onOpenLifeScore={onOpenLifeScore}
        onOpenTrophyCase={onOpenTrophyCase}
        onOpenCommandPalette={onOpenCommandPalette}
        onOpenBackup={onOpenBackup}
      />

      {/* 1. Compact 3-Column Pillar Snapshot */}
      <div className="grid grid-cols-3 gap-2.5 sm:gap-4">
        {/* Finance Snapshot */}
        <div
          onClick={() => onNavigateTab('finance')}
          className="bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 hover:border-emerald-400 dark:hover:border-emerald-500 p-3 sm:p-4 rounded-2xl transition-all cursor-pointer group shadow-2xs"
        >
          <div className="flex items-center justify-between text-slate-400 dark:text-slate-500 mb-1">
            <span className="text-[11px] sm:text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Finance</span>
            <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors" />
          </div>
          <div className="text-sm sm:text-xl font-bold text-slate-900 dark:text-slate-100 truncate">
            {data?.user?.currencySymbol || 'KSh'} {totalSaved.toLocaleString()}
          </div>
          <div className="text-[10px] sm:text-xs text-emerald-600 dark:text-emerald-400 font-medium mt-0.5 truncate">
            {activeGoal ? `${activeGoal.title}: ${goalPercent}%` : 'No active goal'}
          </div>
        </div>

        {/* Health Snapshot */}
        <div
          onClick={() => onNavigateTab('health')}
          className="bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 hover:border-rose-400 dark:hover:border-rose-500 p-3 sm:p-4 rounded-2xl transition-all cursor-pointer group shadow-2xs"
        >
          <div className="flex items-center justify-between text-slate-400 dark:text-slate-500 mb-1">
            <span className="text-[11px] sm:text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Health</span>
            <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 group-hover:text-rose-600 dark:group-hover:text-rose-400 transition-colors" />
          </div>
          <div className="text-sm sm:text-xl font-bold text-slate-900 dark:text-slate-100 truncate">
            {currentWeight && currentWeight > 0 ? `${currentWeight} kg` : '— kg'}
          </div>
          <div className="text-[10px] sm:text-xs text-slate-500 dark:text-slate-400 font-medium mt-0.5 truncate">
            {workoutsThisWeek} {workoutsThisWeek === 1 ? 'workout' : 'workouts'} logged
          </div>
        </div>

        {/* Education Snapshot */}
        <div
          onClick={() => onNavigateTab('education')}
          className="bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 hover:border-blue-400 dark:hover:border-blue-500 p-3 sm:p-4 rounded-2xl transition-all cursor-pointer group shadow-2xs"
        >
          <div className="flex items-center justify-between text-slate-400 dark:text-slate-500 mb-1">
            <span className="text-[11px] sm:text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Education</span>
            <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors" />
          </div>
          <div className="text-sm sm:text-xl font-bold text-slate-900 dark:text-slate-100 truncate">
            {safeProjects.length > 0 ? `${Math.round((safeProjects.filter((p) => p.completed).length / safeProjects.length) * 100)}%` : '0%'}
          </div>
          <div className="text-[10px] sm:text-xs text-blue-600 dark:text-blue-400 font-medium mt-0.5 truncate">
            {safeProjects.filter((p) => p.completed).length}/{safeProjects.length} completed
          </div>
        </div>
      </div>

      {/* 2. Main Workspace Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-5">
        {/* Left 2 Columns: TODAY'S ACTIONS & LIFEHUB AI */}
        <div className="lg:col-span-2 space-y-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 rounded-2xl p-4 sm:p-5 shadow-2xs transition-colors">
            <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-100 dark:border-slate-800">
              <div className="flex items-center gap-2">
                <CheckSquare className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                <h3 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-slate-100 uppercase tracking-wide">
                  Today's Actions
                </h3>
              </div>
              <span className="text-[11px] sm:text-xs font-semibold text-slate-400 dark:text-slate-500">
                {safeFocusItems.filter((i) => i.completed).length}/{safeFocusItems.length}
              </span>
            </div>

            {/* Checklist */}
            <div className="space-y-1 sm:space-y-1.5 mb-3">
              {safeFocusItems.length === 0 ? (
                <div className="py-6 text-center text-xs text-slate-400 dark:text-slate-500 border border-dashed border-slate-200 dark:border-slate-800 rounded-xl">
                  No actions added for today. Type below and press Add.
                </div>
              ) : (
                safeFocusItems.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between px-3 py-2 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800/60 border border-transparent hover:border-slate-100 dark:hover:border-slate-700/60 transition-all text-xs group"
                  >
                    <div
                      onClick={() => onToggleFocus(item.id)}
                      className="flex items-center gap-2.5 cursor-pointer flex-1 min-w-0 select-none"
                    >
                      {item.completed ? (
                        <CheckSquare className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                      ) : (
                        <Square className="w-4 h-4 text-slate-300 dark:text-slate-600 group-hover:text-slate-400 shrink-0" />
                      )}
                      <span className={`font-medium truncate ${item.completed ? 'line-through text-slate-400 dark:text-slate-500' : 'text-slate-800 dark:text-slate-200'}`}>
                        {item.text}
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0 ml-2">
                      <span className="text-[10px] font-medium text-slate-400 dark:text-slate-500 capitalize px-2 py-0.5 bg-slate-100 dark:bg-slate-800 rounded-md">
                        {item.area}
                      </span>
                      <button
                        onClick={() => onDeleteFocus(item.id)}
                        className="text-slate-300 dark:text-slate-600 hover:text-rose-600 dark:hover:text-rose-400 p-1 transition-colors"
                        aria-label="Delete task"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Single Inline Add Form */}
            <form onSubmit={handleAddFocusSubmit} className="flex gap-2 pt-2 border-t border-slate-100 dark:border-slate-800">
              <input
                type="text"
                value={newFocusText}
                onChange={(e) => setNewFocusText(e.target.value)}
                placeholder="Add an action for today..."
                className="flex-1 px-3.5 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:bg-white dark:focus:bg-slate-800 focus:outline-hidden focus:ring-1 focus:ring-purple-400"
              />
              <button
                type="submit"
                className="px-4 py-2 rounded-xl bg-slate-900 dark:bg-purple-600 text-white font-semibold text-xs hover:bg-slate-800 dark:hover:bg-purple-700 transition-colors shrink-0"
              >
                Add
              </button>
            </form>
          </div>

          {/* LifeHub AI Goal Architect Prompt Card */}
          <div className="bg-slate-900 dark:bg-slate-900 border border-slate-800 dark:border-slate-800 text-white rounded-2xl p-4 sm:p-5 shadow-2xs space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-purple-300 text-xs font-bold">
                <Sparkles className="w-4 h-4 text-purple-400" />
                <span>LifeHub AI Goal Architect</span>
              </div>
              <button
                onClick={() => onNavigateTab('ai')}
                className="text-[11px] text-purple-300 hover:text-white font-semibold transition-colors flex items-center gap-1"
              >
                Open Architect →
              </button>
            </div>

            {primaryInsight ? (
              <div className="space-y-2">
                <p className="text-xs font-semibold text-slate-100">{primaryInsight.observation}</p>
                <p className="text-[11px] text-slate-300 leading-relaxed">{primaryInsight.recommendation}</p>
                <div className="flex items-center gap-2 pt-2 border-t border-white/10">
                  <button
                    onClick={() => onAcceptAISuggestion(primaryInsight)}
                    className="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs transition-colors"
                  >
                    Accept
                  </button>
                  <button
                    onClick={() => onIgnoreAISuggestion(primaryInsight.id)}
                    className="px-3 py-1.5 rounded-xl text-slate-400 hover:text-slate-200 text-xs transition-colors"
                  >
                    Dismiss
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
                <p className="text-xs text-slate-300">
                  Ready to architect a goal? Tell LifeHub what you want to achieve (financial, fitness, or academic).
                </p>
                <button
                  onClick={() => onNavigateTab('ai')}
                  className="px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs transition-colors shrink-0"
                >
                  Plan a Goal
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Right 1 Column: UP NEXT & ACTIVE GOAL */}
        <div className="space-y-4">
          {/* UP NEXT */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 rounded-2xl p-4 shadow-2xs space-y-3 transition-colors">
            <div className="flex items-center justify-between pb-2 border-b border-slate-100 dark:border-slate-800">
              <h4 className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-slate-400 dark:text-slate-500" />
                <span>Up Next</span>
              </h4>
            </div>

            {upcomingItems.length === 0 ? (
              <div className="py-4 text-center text-xs text-slate-400 dark:text-slate-500">
                No upcoming events or deadlines.
              </div>
            ) : (
              <div className="space-y-2">
                {upcomingItems.map((item) => (
                  <div
                    key={item.id}
                    onClick={() => onNavigateTab(item.tab)}
                    className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer text-xs space-y-0.5"
                  >
                    <div className="font-semibold text-slate-900 dark:text-slate-100 truncate">
                      {item.title}
                    </div>
                    <div className="flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
                      <span>{item.subtitle}</span>
                      <span className="font-medium text-purple-600 dark:text-purple-400">{item.due}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* ACTIVE SAVINGS GOAL */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 rounded-2xl p-4 shadow-2xs space-y-3 transition-colors">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <Target className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                <h4 className="text-xs font-bold text-slate-900 dark:text-slate-100">
                  {activeGoal ? activeGoal.title : 'Savings Goal'}
                </h4>
              </div>
              <span className="text-xs font-bold text-emerald-700 dark:text-emerald-400">{goalPercent}%</span>
            </div>

            {activeGoal ? (
              <div>
                <div className="w-full bg-slate-100 dark:bg-slate-800 rounded-full h-1.5 overflow-hidden">
                  <div
                    className="bg-emerald-600 dark:bg-emerald-500 h-1.5 rounded-full transition-all duration-300"
                    style={{ width: `${goalPercent}%` }}
                  />
                </div>
                <div className="flex justify-between text-[10px] text-slate-400 dark:text-slate-500 mt-1.5">
                  <span>{data?.user?.currencySymbol || 'KSh'} {(activeGoal.currentAmount || 0).toLocaleString()} saved</span>
                  <span>Goal: {data?.user?.currencySymbol || 'KSh'} {(activeGoal.targetAmount || 0).toLocaleString()}</span>
                </div>
              </div>
            ) : (
              <div className="py-2 text-center text-xs text-slate-400 dark:text-slate-500">
                <button
                  onClick={() => onNavigateTab('finance')}
                  className="text-xs text-emerald-600 dark:text-emerald-400 font-semibold hover:underline"
                >
                  + Add your first savings goal
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* 3. Non-Phone (Tablet & Desktop) Calendar & Goals Deadlines Hub */}
      <div className="hidden md:block pt-2">
        <DashboardCalendarWidget data={data} onNavigateTab={onNavigateTab} />
      </div>
    </div>
  );
};
