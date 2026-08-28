import React, { useState } from 'react';
import {
  Sparkles,
  X,
  Dumbbell,
  Flame,
  CheckCircle2,
  Calendar,
  Clock,
  ArrowRight,
  TrendingUp,
  Heart,
  DollarSign,
  GraduationCap,
  Briefcase,
  Users,
  ShieldCheck,
  Zap,
  ListTodo,
  Loader2,
  ChevronDown,
  ChevronUp,
  Activity,
  Target,
  Moon
} from 'lucide-react';

export const RoutineRecommenderModal = ({
  isOpen,
  onClose,
  initialCategory = 'health_workout',
  initialGoal = 'Fat Loss & High Caloric Burn',
  userProfile = {},
  onAdoptRoutine,
}) => {
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [selectedGoal, setSelectedGoal] = useState(initialGoal);
  const [customPrompt, setCustomPrompt] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [routines, setRoutines] = useState([]);
  const [expandedRoutineId, setExpandedRoutineId] = useState(null);
  const [adoptedRoutineIds, setAdoptedRoutineIds] = useState([]);
  const [hasLoaded, setHasLoaded] = useState(false);

  // Goal options based on category
  const categoryGoalOptions = {
    health_workout: [
      { id: 'fat_loss', label: 'Fat Loss & Conditioning', icon: Flame },
      { id: 'muscle_building', label: 'Muscle Building & Hypertrophy', icon: Dumbbell },
      { id: 'cardio_5k', label: 'Cardio, 5K & Heart Health', icon: Heart },
      { id: 'mobility_posture', label: 'Mobility & Desk Posture', icon: Activity },
      { id: 'stress_relief', label: 'Mental Calming & Recovery', icon: Sparkles },
    ],
    finance: [
      { id: 'zerobased_budget', label: 'Zero-Based Budget & Savings', icon: DollarSign },
      { id: 'debt_snowball', label: 'Debt Payoff & Expense Trim', icon: TrendingUp },
      { id: 'invest_routine', label: 'Monthly Wealth Compounding', icon: ShieldCheck },
    ],
    education: [
      { id: 'deep_work', label: '90-Min Deep Work Sprint', icon: Zap },
      { id: 'spaced_repetition', label: 'Active Recall & Spaced Repetition', icon: GraduationCap },
      { id: 'coding_portfolio', label: 'Daily 1-Hr Coding Sprint', icon: ListTodo },
    ],
    career: [
      { id: 'weekly_networking', label: 'Weekly Networking & Coffee Chats', icon: Users },
      { id: 'portfolio_polish', label: 'Resume & Project Polish Sprint', icon: Briefcase },
      { id: 'interview_prep', label: 'Technical Interview Mastery', icon: Target },
    ],
    mindfulness: [
      { id: 'morning_momentum', label: 'Morning Momentum Protocol', icon: Flame },
      { id: 'evening_winddown', label: 'Evening Digital Sundown', icon: Moon },
    ]
  };

  // Fetch or trigger routines
  const fetchRoutines = async (cat, goal, customText = '') => {
    setIsLoading(true);
    try {
      const response = await fetch('/api/ai/recommend-routines', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          category: cat,
          goalType: goal,
          userProfile,
          customPrompt: customText,
        }),
      });
      const data = await response.json();
      if (data.routines && data.routines.length > 0) {
        setRoutines(data.routines);
        setExpandedRoutineId(data.routines[0]?.id || null);
      }
    } catch (err) {
      console.error('Error fetching routine recommendations:', err);
    } finally {
      setIsLoading(false);
      setHasLoaded(true);
    }
  };

  React.useEffect(() => {
    if (isOpen && !hasLoaded) {
      fetchRoutines(selectedCategory, selectedGoal);
    }
  }, [isOpen]);

  const handleCategoryChange = (cat) => {
    setSelectedCategory(cat);
    const defaultGoal = categoryGoalOptions[cat]?.[0]?.label || 'General Goal';
    setSelectedGoal(defaultGoal);
    fetchRoutines(cat, defaultGoal);
  };

  const handleGoalSelect = (goalLabel) => {
    setSelectedGoal(goalLabel);
    fetchRoutines(selectedCategory, goalLabel);
  };

  const handleCustomGenerate = (e) => {
    e.preventDefault();
    if (!customPrompt.trim()) return;
    fetchRoutines(selectedCategory, selectedGoal, customPrompt.trim());
  };

  const handleAdopt = (routine) => {
    if (onAdoptRoutine) {
      onAdoptRoutine(routine);
      setAdoptedRoutineIds((prev) => [...prev, routine.id]);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 overflow-y-auto">
      <div className="bg-white dark:bg-slate-900 rounded-2xl w-full max-w-4xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col max-h-[90vh]">
        {/* Modal Header */}
        <div className="p-4 sm:p-5 border-b border-slate-100 dark:border-slate-800 bg-slate-900 text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-300 flex items-center justify-center border border-amber-500/30">
              <Sparkles className="w-5 h-5 text-amber-400" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-bold text-base sm:text-lg text-white">AI Routine & Habit Architect</h3>
                <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-amber-500/30 text-amber-300 border border-amber-400/40">
                  AI Powered
                </span>
              </div>
              <p className="text-xs text-slate-300">
                Actionable routines for fitness, learning, budgeting, and career development.
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-lg bg-slate-800 text-slate-400 hover:text-white flex items-center justify-center transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Category Tabs */}
        <div className="bg-slate-50 dark:bg-slate-800/80 border-b border-slate-200/80 dark:border-slate-700/60 px-4 pt-3 pb-2 flex gap-2 overflow-x-auto">
          {[
            { id: 'health_workout', label: 'Workout & Health', icon: Dumbbell },
            { id: 'finance', label: 'Finance & Savings', icon: DollarSign },
            { id: 'education', label: 'Study & Learning', icon: GraduationCap },
            { id: 'career', label: 'Career & Growth', icon: Briefcase },
            { id: 'mindfulness', label: 'Daily Protocols', icon: Zap },
          ].map((cat) => {
            const Icon = cat.icon;
            const isSel = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => handleCategoryChange(cat.id)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold flex items-center gap-2 whitespace-nowrap transition-all ${
                  isSel
                    ? 'bg-slate-900 dark:bg-slate-700 text-white shadow-2xs'
                    : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-750'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isSel ? 'text-amber-400' : 'text-slate-400'}`} />
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>

        {/* Goal Selector Chips */}
        <div className="p-4 border-b border-slate-100 dark:border-slate-800 space-y-2.5 bg-white dark:bg-slate-900">
          <span className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider block">
            Select Target Goal:
          </span>

          <div className="flex flex-wrap gap-2">
            {categoryGoalOptions[selectedCategory]?.map((g) => {
              const Icon = g.icon;
              const isSel = selectedGoal === g.label;
              return (
                <button
                  key={g.id}
                  onClick={() => handleGoalSelect(g.label)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all ${
                    isSel
                      ? 'bg-amber-600 text-white shadow-2xs'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{g.label}</span>
                </button>
              );
            })}
          </div>

          <form onSubmit={handleCustomGenerate} className="flex gap-2 pt-1">
            <input
              type="text"
              value={customPrompt}
              onChange={(e) => setCustomPrompt(e.target.value)}
              placeholder="Or type a custom goal: e.g. 30-min dorm bodyweight circuit with no equipment..."
              className="flex-1 px-3 py-1.5 text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-800 dark:text-slate-200 focus:outline-hidden"
            />
            <button
              type="submit"
              disabled={isLoading}
              className="px-3.5 py-1.5 rounded-xl bg-slate-900 dark:bg-amber-600 text-white font-semibold text-xs hover:bg-slate-800 dark:hover:bg-amber-500 disabled:opacity-50"
            >
              Generate
            </button>
          </form>
        </div>

        {/* Content Body: Routines Feed */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4 bg-slate-50/50 dark:bg-slate-950/40">
          {isLoading ? (
            <div className="p-12 text-center space-y-3">
              <Loader2 className="w-7 h-7 text-amber-600 animate-spin mx-auto" />
              <p className="text-xs font-semibold text-slate-600 dark:text-slate-400">Architecting structured routine...</p>
            </div>
          ) : routines.length === 0 ? (
            <div className="p-8 text-center bg-white dark:bg-slate-900 border border-dashed border-slate-200 dark:border-slate-800 rounded-2xl text-xs text-slate-400 dark:text-slate-500">
              No routine recommendations loaded. Click a goal chip above to generate.
            </div>
          ) : (
            <div className="space-y-4">
              {routines.map((routine) => {
                const isExpanded = expandedRoutineId === routine.id;
                const isAdopted = adoptedRoutineIds.includes(routine.id);

                return (
                  <div
                    key={routine.id}
                    className="bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 rounded-2xl p-4 sm:p-5 shadow-2xs space-y-3.5 transition-colors"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div>
                        <div className="flex items-center gap-2 flex-wrap mb-1">
                          <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300">
                            {routine.frequency || '3-4x / week'}
                          </span>
                          <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                            {routine.estimatedDuration || '45 mins'}
                          </span>
                        </div>
                        <h4 className="text-base font-bold text-slate-900 dark:text-slate-100">{routine.title}</h4>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{routine.description}</p>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => handleAdopt(routine)}
                          disabled={isAdopted}
                          className={`px-3.5 py-1.5 rounded-xl font-bold text-xs flex items-center gap-1.5 transition-all shadow-2xs ${
                            isAdopted
                              ? 'bg-emerald-600 text-white'
                              : 'bg-slate-900 dark:bg-amber-600 text-white hover:bg-slate-800 dark:hover:bg-amber-500'
                          }`}
                        >
                          {isAdopted ? <CheckCircle2 className="w-3.5 h-3.5" /> : <Sparkles className="w-3.5 h-3.5" />}
                          <span>{isAdopted ? 'Adopted' : 'Adopt Routine'}</span>
                        </button>

                        <button
                          onClick={() => setExpandedRoutineId(isExpanded ? null : routine.id)}
                          className="p-1.5 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
                        >
                          {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                        </button>
                      </div>
                    </div>

                    {isExpanded && (
                      <div className="pt-3 border-t border-slate-100 dark:border-slate-800 space-y-3 text-xs">
                        {routine.schedule && (
                          <div className="space-y-1.5">
                            <span className="font-bold text-slate-700 dark:text-slate-300 block">Weekly Breakdown:</span>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                              {routine.schedule.map((item, idx) => (
                                <div
                                  key={idx}
                                  className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-700/60"
                                >
                                  <span className="font-bold text-slate-900 dark:text-slate-100 block text-xs">{item.day || item.name}</span>
                                  <p className="text-slate-600 dark:text-slate-400 text-[11px] mt-0.5">{item.focus || item.detail}</p>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
