import React, { useState } from 'react';
import {
  Target,
  Flame,
  CheckSquare,
  Square,
  Plus,
  Trash2,
  Calendar,
  Sparkles,
  Zap
} from 'lucide-react';
import { RoutineRecommenderModal } from './RoutineRecommenderModal.jsx';

export const GoalsModule = ({
  goals = [],
  habits = [],
  tasks = [],
  savingsGoals = [],
  currencySymbol = 'KSh',
  onAddGoal,
  onUpdateGoalProgress,
  onDeleteGoal,
  onAddHabit,
  onToggleHabitToday,
  onDeleteHabit,
  onAddTask,
  onToggleTask,
  onDeleteTask,
}) => {
  const [activeTab, setActiveTab] = useState('goals');

  const [showAddGoalModal, setShowAddGoalModal] = useState(false);
  const [showAddHabitModal, setShowAddHabitModal] = useState(false);
  const [showAddTaskModal, setShowAddTaskModal] = useState(false);
  const [showRoutineModal, setShowRoutineModal] = useState(false);
  const [routineCategory, setRoutineCategory] = useState('education');

  // Goal Form
  const [goalTitle, setGoalTitle] = useState('');
  const [goalDesc, setGoalDesc] = useState('');
  const [goalArea, setGoalArea] = useState('education');
  const [goalDeadline, setGoalDeadline] = useState('');

  // Habit Form
  const [habitName, setHabitName] = useState('');
  const [habitFreq, setHabitFreq] = useState('daily');
  const [habitArea, setHabitArea] = useState('health');

  // Task Form
  const [taskTitle, setTaskTitle] = useState('');
  const [taskPriority, setTaskPriority] = useState('medium');
  const [taskArea, setTaskArea] = useState('education');
  const [taskDueDate, setTaskDueDate] = useState('');

  const safeGoals = goals || [];
  const safeHabits = habits || [];
  const safeTasks = tasks || [];

  const handleOpenRoutineModal = (cat = 'education') => {
    setRoutineCategory(cat);
    setShowRoutineModal(true);
  };

  const handleAdoptRoutine = (routine) => {
    if (routine.habitsToGenerate && onAddHabit) {
      routine.habitsToGenerate.forEach((hName) => {
        onAddHabit({
          name: hName,
          frequency: routine.weeklyFrequency || 'daily',
          area: routine.category === 'finance' ? 'finance' : routine.category === 'education' ? 'education' : 'health',
        });
      });
    }

    if (routine.tasksToSchedule && onAddTask) {
      routine.tasksToSchedule.forEach((t) => {
        onAddTask({
          title: t.title,
          priority: t.priority || 'high',
          area: routine.category === 'finance' ? 'finance' : 'education',
          dueDate: t.dueDate || 'Tomorrow',
        });
      });
    }
  };

  const handleCreateGoal = (e) => {
    e.preventDefault();
    if (!goalTitle.trim()) return;

    onAddGoal({
      title: goalTitle.trim(),
      description: goalDesc.trim() || undefined,
      area: goalArea,
      targetDate: goalDeadline || new Date().toISOString().split('T')[0],
      progressPercent: 0,
    });

    setGoalTitle('');
    setGoalDesc('');
    setGoalDeadline('');
    setShowAddGoalModal(false);
  };

  const handleCreateHabit = (e) => {
    e.preventDefault();
    if (!habitName.trim()) return;

    onAddHabit({
      name: habitName.trim(),
      frequency: habitFreq,
      area: habitArea,
    });

    setHabitName('');
    setShowAddHabitModal(false);
  };

  const handleCreateTask = (e) => {
    e.preventDefault();
    if (!taskTitle.trim()) return;

    onAddTask({
      title: taskTitle.trim(),
      priority: taskPriority,
      area: taskArea,
      dueDate: taskDueDate || 'Today',
    });

    setTaskTitle('');
    setTaskDueDate('');
    setShowAddTaskModal(false);
  };

  return (
    <div className="space-y-5 pb-10 max-w-5xl mx-auto">
      {/* 1. Header */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 rounded-2xl p-4 sm:p-5 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-3 transition-colors">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-amber-50 dark:bg-amber-950/40 text-amber-600 dark:text-amber-400 flex items-center justify-center font-bold">
            <Target className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">Goals & Habits</h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">Plan high-impact milestones, daily habits, and action items.</p>
          </div>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <button
            onClick={() => handleOpenRoutineModal(activeTab === 'goals' ? 'education' : 'health')}
            className="px-3 py-2 bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-300 border border-amber-200/70 dark:border-amber-800/60 rounded-xl text-xs font-semibold hover:bg-amber-100 dark:hover:bg-amber-900/40 flex items-center gap-1.5 transition-colors shadow-2xs"
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
            <span>AI Routines</span>
          </button>

          {activeTab === 'goals' && (
            <button
              onClick={() => setShowAddGoalModal(true)}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-600 hover:bg-amber-500 text-white font-semibold text-xs transition-colors shadow-2xs"
            >
              <Plus className="w-4 h-4" />
              <span>New Goal</span>
            </button>
          )}
          {activeTab === 'habits' && (
            <button
              onClick={() => setShowAddHabitModal(true)}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-600 hover:bg-amber-500 text-white font-semibold text-xs transition-colors shadow-2xs"
            >
              <Plus className="w-4 h-4" />
              <span>New Habit</span>
            </button>
          )}
          {activeTab === 'tasks' && (
            <button
              onClick={() => setShowAddTaskModal(true)}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-600 hover:bg-amber-500 text-white font-semibold text-xs transition-colors shadow-2xs"
            >
              <Plus className="w-4 h-4" />
              <span>New Task</span>
            </button>
          )}
        </div>
      </div>

      {/* 2. Tabs */}
      <div className="flex items-center p-1 bg-slate-100 dark:bg-slate-800/80 rounded-xl border border-slate-200/80 dark:border-slate-700/60 text-xs font-semibold max-w-lg">
        <button
          onClick={() => setActiveTab('goals')}
          className={`flex-1 py-1.5 text-center rounded-lg transition-all ${
            activeTab === 'goals'
              ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white font-bold shadow-2xs'
              : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
          }`}
        >
          Goals ({safeGoals.length})
        </button>
        <button
          onClick={() => setActiveTab('habits')}
          className={`flex-1 py-1.5 text-center rounded-lg transition-all ${
            activeTab === 'habits'
              ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white font-bold shadow-2xs'
              : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
          }`}
        >
          Habits ({safeHabits.length})
        </button>
        <button
          onClick={() => setActiveTab('tasks')}
          className={`flex-1 py-1.5 text-center rounded-lg transition-all ${
            activeTab === 'tasks'
              ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white font-bold shadow-2xs'
              : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
          }`}
        >
          Tasks ({safeTasks.length})
        </button>
      </div>

      {/* 3. GOALS TAB */}
      {activeTab === 'goals' && (
        <div className="space-y-4">
          {safeGoals.length === 0 ? (
            <div className="p-8 text-center bg-white dark:bg-slate-900 border border-dashed border-slate-200 dark:border-slate-800 rounded-2xl space-y-1 text-xs text-slate-400 dark:text-slate-500">
              No goals set yet. Click "+ New Goal" to establish your strategic milestones.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {safeGoals.map((g) => (
                <div
                  key={g.id}
                  className="bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 rounded-2xl p-4 sm:p-5 shadow-2xs space-y-3 transition-colors"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <span className="px-2 py-0.5 rounded-md text-[10px] font-bold uppercase bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300">
                        {g.area}
                      </span>
                      <h3 className="font-bold text-slate-900 dark:text-slate-100 text-sm mt-1.5">{g.title}</h3>
                      {g.description && <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{g.description}</p>}
                    </div>

                    <button
                      onClick={() => onDeleteGoal(g.id)}
                      className="text-slate-300 dark:text-slate-600 hover:text-rose-600 dark:hover:text-rose-400 p-1"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  {/* Progress bar */}
                  <div className="space-y-1.5">
                    <div className="flex justify-between text-xs font-semibold">
                      <span className="text-slate-500 dark:text-slate-400 text-[11px]">Progress</span>
                      <span className="text-amber-600 dark:text-amber-400 font-bold text-xs">{g.progressPercent || 0}%</span>
                    </div>
                    <div className="w-full bg-slate-100 dark:bg-slate-800 h-2 rounded-full overflow-hidden">
                      <div
                        className="bg-amber-500 dark:bg-amber-400 h-full rounded-full transition-all duration-300"
                        style={{ width: `${g.progressPercent || 0}%` }}
                      />
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-slate-100 dark:border-slate-800 text-xs">
                    <span className="text-slate-400 dark:text-slate-500 text-[11px]">Due: {g.targetDate}</span>
                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => onUpdateGoalProgress(g.id, Math.max(0, (g.progressPercent || 0) - 10))}
                        className="px-2 py-1 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded text-slate-700 dark:text-slate-300 font-bold text-xs"
                      >
                        -10%
                      </button>
                      <button
                        onClick={() => onUpdateGoalProgress(g.id, Math.min(100, (g.progressPercent || 0) + 10))}
                        className="px-2 py-1 bg-amber-100 dark:bg-amber-950/60 hover:bg-amber-200 dark:hover:bg-amber-900/60 rounded text-amber-800 dark:text-amber-300 font-bold text-xs"
                      >
                        +10%
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* 4. HABITS TAB */}
      {activeTab === 'habits' && (
        <div className="space-y-4">
          {safeHabits.length === 0 ? (
            <div className="p-8 text-center bg-white dark:bg-slate-900 border border-dashed border-slate-200 dark:border-slate-800 rounded-2xl space-y-1 text-xs text-slate-400 dark:text-slate-500">
              No habits created yet. Click "+ New Habit" to track your daily streaks.
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3.5">
              {safeHabits.map((h) => (
                <div
                  key={h.id}
                  className="bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 rounded-2xl p-4 shadow-2xs space-y-3 transition-colors"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <h4 className="font-bold text-slate-900 dark:text-slate-100 text-sm">{h.name}</h4>
                      <span className="text-[11px] text-slate-400 dark:text-slate-500 capitalize">{h.area} • {h.frequency}</span>
                    </div>
                    <button
                      onClick={() => onDeleteHabit(h.id)}
                      className="text-slate-300 dark:text-slate-600 hover:text-rose-600 dark:hover:text-rose-400 p-1"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-slate-100 dark:border-slate-800">
                    <div className="flex items-center gap-1 text-amber-600 dark:text-amber-400 font-bold text-xs">
                      <Flame className="w-4 h-4 fill-amber-500" />
                      <span>{h.streakDays || 0} day streak</span>
                    </div>

                    <button
                      onClick={() => onToggleHabitToday(h.id)}
                      className={`px-3 py-1 rounded-xl text-xs font-semibold transition-colors ${
                        h.completedToday
                          ? 'bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300'
                          : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                      }`}
                    >
                      {h.completedToday ? 'Done Today' : 'Mark Done'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* 5. TASKS TAB */}
      {activeTab === 'tasks' && (
        <div className="bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 rounded-2xl p-4 sm:p-5 shadow-2xs space-y-3 transition-colors">
          {safeTasks.length === 0 ? (
            <div className="p-8 text-center border border-dashed border-slate-200 dark:border-slate-800 rounded-xl text-xs text-slate-400 dark:text-slate-500">
              No tasks scheduled. Click "+ New Task" to add action items.
            </div>
          ) : (
            <div className="space-y-2">
              {safeTasks.map((t) => (
                <div
                  key={t.id}
                  className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-700/60 text-xs transition-colors"
                >
                  <div
                    onClick={() => onToggleTask(t.id)}
                    className="flex items-center gap-3 cursor-pointer flex-1 select-none"
                  >
                    {t.completed ? (
                      <CheckSquare className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                    ) : (
                      <Square className="w-4 h-4 text-slate-300 dark:text-slate-600 shrink-0" />
                    )}
                    <div>
                      <span className={`font-semibold ${t.completed ? 'line-through text-slate-400 dark:text-slate-500' : 'text-slate-900 dark:text-slate-100'}`}>
                        {t.title}
                      </span>
                      <span className="text-[11px] text-slate-500 dark:text-slate-400 block capitalize">{t.area}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="text-[11px] font-medium text-slate-400 dark:text-slate-500">{t.dueDate}</span>
                    <button
                      onClick={() => onDeleteTask(t.id)}
                      className="text-slate-300 dark:text-slate-600 hover:text-rose-600 dark:hover:text-rose-400 p-1"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Routine Recommender Modal */}
      {showRoutineModal && (
        <RoutineRecommenderModal
          isOpen={showRoutineModal}
          onClose={() => setShowRoutineModal(false)}
          onAdoptRoutine={handleAdoptRoutine}
          selectedCategory={routineCategory}
        />
      )}

      {/* ADD GOAL MODAL */}
      {showAddGoalModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 rounded-2xl max-w-md w-full p-5 sm:p-6 space-y-4 shadow-xl border border-slate-200 dark:border-slate-800 text-xs">
            <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">Set Strategic Goal</h3>
            <form onSubmit={handleCreateGoal} className="space-y-3">
              <div>
                <label className="font-semibold text-slate-700 dark:text-slate-300 block mb-1">Goal Title</label>
                <input
                  type="text"
                  required
                  value={goalTitle}
                  onChange={(e) => setGoalTitle(e.target.value)}
                  placeholder="e.g. Master Distributed Systems & Go"
                  className="w-full px-3 py-2 border border-slate-200 dark:border-slate-700 rounded-xl bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="font-semibold text-slate-700 dark:text-slate-300 block mb-1">Area</label>
                  <select
                    value={goalArea}
                    onChange={(e) => setGoalArea(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-200 dark:border-slate-700 rounded-xl bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100"
                  >
                    <option value="education">Education</option>
                    <option value="career">Career</option>
                    <option value="finance">Finance</option>
                    <option value="health">Health</option>
                  </select>
                </div>
                <div>
                  <label className="font-semibold text-slate-700 dark:text-slate-300 block mb-1">Target Date</label>
                  <input
                    type="date"
                    value={goalDeadline}
                    onChange={(e) => setGoalDeadline(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-200 dark:border-slate-700 rounded-xl bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100"
                  />
                </div>
              </div>

              <div>
                <label className="font-semibold text-slate-700 dark:text-slate-300 block mb-1">Description</label>
                <textarea
                  rows={2}
                  value={goalDesc}
                  onChange={(e) => setGoalDesc(e.target.value)}
                  placeholder="Why is this goal important?"
                  className="w-full px-3 py-2 border border-slate-200 dark:border-slate-700 rounded-xl bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddGoalModal(false)}
                  className="px-3.5 py-2 rounded-xl text-slate-600 dark:text-slate-400 font-semibold hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-slate-900 dark:bg-amber-600 text-white font-semibold hover:bg-slate-800 dark:hover:bg-amber-500"
                >
                  Save Goal
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ADD HABIT MODAL */}
      {showAddHabitModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 rounded-2xl max-w-md w-full p-5 sm:p-6 space-y-4 shadow-xl border border-slate-200 dark:border-slate-800 text-xs">
            <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">Add Daily Habit</h3>
            <form onSubmit={handleCreateHabit} className="space-y-3">
              <div>
                <label className="font-semibold text-slate-700 dark:text-slate-300 block mb-1">Habit Name</label>
                <input
                  type="text"
                  required
                  value={habitName}
                  onChange={(e) => setHabitName(e.target.value)}
                  placeholder="e.g. Read 20 pages / 45m workout"
                  className="w-full px-3 py-2 border border-slate-200 dark:border-slate-700 rounded-xl bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="font-semibold text-slate-700 dark:text-slate-300 block mb-1">Area</label>
                  <select
                    value={habitArea}
                    onChange={(e) => setHabitArea(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-200 dark:border-slate-700 rounded-xl bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100"
                  >
                    <option value="health">Health & Wellness</option>
                    <option value="education">Education & Code</option>
                    <option value="finance">Finance</option>
                    <option value="career">Career</option>
                  </select>
                </div>
                <div>
                  <label className="font-semibold text-slate-700 dark:text-slate-300 block mb-1">Frequency</label>
                  <select
                    value={habitFreq}
                    onChange={(e) => setHabitFreq(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-200 dark:border-slate-700 rounded-xl bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100"
                  >
                    <option value="daily">Daily</option>
                    <option value="weekdays">Weekdays</option>
                    <option value="weekly">Weekly</option>
                  </select>
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddHabitModal(false)}
                  className="px-3.5 py-2 rounded-xl text-slate-600 dark:text-slate-400 font-semibold hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-slate-900 dark:bg-amber-600 text-white font-semibold hover:bg-slate-800 dark:hover:bg-amber-500"
                >
                  Save Habit
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ADD TASK MODAL */}
      {showAddTaskModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 rounded-2xl max-w-md w-full p-5 sm:p-6 space-y-4 shadow-xl border border-slate-200 dark:border-slate-800 text-xs">
            <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">Add Action Task</h3>
            <form onSubmit={handleCreateTask} className="space-y-3">
              <div>
                <label className="font-semibold text-slate-700 dark:text-slate-300 block mb-1">Task Title</label>
                <input
                  type="text"
                  required
                  value={taskTitle}
                  onChange={(e) => setTaskTitle(e.target.value)}
                  placeholder="e.g. Implement distributed Raft leader election"
                  className="w-full px-3 py-2 border border-slate-200 dark:border-slate-700 rounded-xl bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="font-semibold text-slate-700 dark:text-slate-300 block mb-1">Area</label>
                  <select
                    value={taskArea}
                    onChange={(e) => setTaskArea(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-200 dark:border-slate-700 rounded-xl bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100"
                  >
                    <option value="education">Education</option>
                    <option value="career">Career</option>
                    <option value="health">Health</option>
                    <option value="finance">Finance</option>
                  </select>
                </div>
                <div>
                  <label className="font-semibold text-slate-700 dark:text-slate-300 block mb-1">Priority</label>
                  <select
                    value={taskPriority}
                    onChange={(e) => setTaskPriority(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-200 dark:border-slate-700 rounded-xl bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100"
                  >
                    <option value="high">High</option>
                    <option value="medium">Medium</option>
                    <option value="low">Low</option>
                  </select>
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddTaskModal(false)}
                  className="px-3.5 py-2 rounded-xl text-slate-600 dark:text-slate-400 font-semibold hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-slate-900 dark:bg-amber-600 text-white font-semibold hover:bg-slate-800 dark:hover:bg-amber-500"
                >
                  Save Task
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
