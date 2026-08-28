import React, { useState, useEffect, useRef } from 'react';
import {
  Search,
  Command,
  Plus,
  GraduationCap,
  PiggyBank,
  HeartPulse,
  Target,
  Sparkles,
  Award,
  Sun,
  Moon,
  Calendar,
  Download,
  Flame,
  ArrowRight,
  X,
  FileText,
  Clock,
  Layers
} from 'lucide-react';
import { playClickSound } from '../utils/audioEffects.js';

export const CommandPaletteModal = ({
  isOpen,
  onClose,
  data,
  activeTab,
  onNavigateTab,
  onOpenQuickAdd,
  onToggleTheme,
  theme,
  onOpenLifeScore,
  onOpenTrophyCase,
  onOpenBackup,
  onOpenAI,
}) => {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setSelectedIndex(0);
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  // Build searchable items
  const quickActions = [
    {
      id: 'qa_score',
      type: 'action',
      title: 'View Life Score & AI Weekly Debrief',
      subtitle: 'Holistic health & productivity score across all pillars',
      icon: Award,
      color: 'text-amber-500 bg-amber-50 dark:bg-amber-950/60',
      action: () => {
        onOpenLifeScore();
        onClose();
      },
    },
    {
      id: 'qa_trophy',
      type: 'action',
      title: 'Open Achievements & Trophy Case',
      subtitle: 'View your Life XP, level, and unlocked milestone badges',
      icon: Flame,
      color: 'text-purple-500 bg-purple-50 dark:bg-purple-950/60',
      action: () => {
        onOpenTrophyCase();
        onClose();
      },
    },
    {
      id: 'qa_ai',
      type: 'action',
      title: 'Ask LifeHub AI Advisor',
      subtitle: 'AI strategy, academic planning, and habit synthesis',
      icon: Sparkles,
      color: 'text-purple-600 bg-purple-50 dark:bg-purple-950/60',
      action: () => {
        onOpenAI();
        onClose();
      },
    },
    {
      id: 'qa_quick_add',
      type: 'action',
      title: 'Quick Add Item (Task, Expense, Study, Assignment)',
      subtitle: 'Instantly add new records into your workspace',
      icon: Plus,
      color: 'text-blue-600 bg-blue-50 dark:bg-blue-950/60',
      action: () => {
        onOpenQuickAdd();
        onClose();
      },
    },
    {
      id: 'qa_theme',
      type: 'action',
      title: theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode',
      subtitle: 'Toggle app color appearance',
      icon: theme === 'dark' ? Sun : Moon,
      color: 'text-slate-600 bg-slate-100 dark:bg-slate-800',
      action: () => {
        onToggleTheme();
        onClose();
      },
    },
    {
      id: 'qa_backup',
      type: 'action',
      title: 'Export Data & Calendar Sync (.ics, CSV, JSON)',
      subtitle: 'Backup your data or sync deadlines to Google Calendar',
      icon: Download,
      color: 'text-emerald-600 bg-emerald-50 dark:bg-emerald-950/60',
      action: () => {
        onOpenBackup();
        onClose();
      },
    },
  ];

  // Searchable navigation modules
  const navModules = [
    { id: 'nav_home', title: 'Dashboard Overview', subtitle: 'Go to Command Center', icon: Layers, tab: 'home' },
    { id: 'nav_edu', title: 'Education & Study Suite', subtitle: 'Modules, assignments & Pomodoro', icon: GraduationCap, tab: 'education' },
    { id: 'nav_fin', title: 'Financial Command', subtitle: 'Accounts, expenses & savings', icon: PiggyBank, tab: 'finance' },
    { id: 'nav_health', title: 'Health & Vitality', subtitle: 'Sleep, workouts & habits', icon: HeartPulse, tab: 'health' },
    { id: 'nav_goals', title: 'Goals & Discipline', subtitle: 'Milestones, tasks & streaks', icon: Target, tab: 'goals' },
    { id: 'nav_cal', title: 'Calendar & Schedule', subtitle: 'Timeline & deadlines', icon: Calendar, tab: 'calendar' },
  ];

  // Dynamic user data items
  const userItems = [];
  (data?.academicCourses || []).forEach((c) => {
    userItems.push({
      id: `course_${c.id}`,
      type: 'course',
      title: `${c.code}: ${c.name}`,
      subtitle: `Course • Grade Target: ${c.grade || 'A'} • Progress: ${c.progress || 0}%`,
      icon: GraduationCap,
      color: 'text-blue-500 bg-blue-50 dark:bg-blue-950/60',
      action: () => {
        onNavigateTab('education');
        onClose();
      },
    });
  });

  (data?.academicAssignments || []).forEach((a) => {
    userItems.push({
      id: `asg_${a.id}`,
      type: 'assignment',
      title: a.title,
      subtitle: `Assignment (${a.courseName}) • Due ${a.dueDate} • Priority: ${a.priority}`,
      icon: FileText,
      color: 'text-purple-500 bg-purple-50 dark:bg-purple-950/60',
      action: () => {
        onNavigateTab('education');
        onClose();
      },
    });
  });

  (data?.habits || []).forEach((h) => {
    userItems.push({
      id: `habit_${h.id}`,
      type: 'habit',
      title: h.name,
      subtitle: `Habit • Streak: ${h.streak || 0} days • ${h.completedToday ? 'Completed today' : 'Pending'}`,
      icon: Flame,
      color: 'text-amber-500 bg-amber-50 dark:bg-amber-950/60',
      action: () => {
        onNavigateTab('goals');
        onClose();
      },
    });
  });

  (data?.savingsGoals || []).forEach((g) => {
    userItems.push({
      id: `savings_${g.id}`,
      type: 'savings',
      title: `Savings: ${g.title}`,
      subtitle: `Target: ${g.targetAmount} ${data?.user?.currencySymbol || 'KSh'} (${Math.round(((g.currentAmount || 0) / (g.targetAmount || 1)) * 100)}%)`,
      icon: PiggyBank,
      color: 'text-emerald-500 bg-emerald-50 dark:bg-emerald-950/60',
      action: () => {
        onNavigateTab('finance');
        onClose();
      },
    });
  });

  // Filter items based on query
  const q = query.toLowerCase().trim();
  const filteredActions = quickActions.filter(
    (item) => item.title.toLowerCase().includes(q) || item.subtitle.toLowerCase().includes(q)
  );

  const filteredNav = navModules
    .filter((item) => item.title.toLowerCase().includes(q) || item.subtitle.toLowerCase().includes(q))
    .map((item) => ({
      ...item,
      color: 'text-slate-600 bg-slate-100 dark:bg-slate-800',
      action: () => {
        onNavigateTab(item.tab);
        onClose();
      },
    }));

  const filteredUserData = userItems.filter(
    (item) => item.title.toLowerCase().includes(q) || item.subtitle.toLowerCase().includes(q)
  );

  const allFiltered = [...filteredActions, ...filteredNav, ...filteredUserData];

  // Keyboard navigation
  const handleKeyDown = (e) => {
    if (e.key === 'Escape') {
      onClose();
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev + 1) % (allFiltered.length || 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev - 1 + (allFiltered.length || 1)) % (allFiltered.length || 1));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (allFiltered[selectedIndex]) {
        playClickSound();
        allFiltered[selectedIndex].action();
      }
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-start justify-center pt-16 sm:pt-24 p-4 animate-in fade-in duration-150"
      onClick={onClose}
    >
      <div
        className="bg-white dark:bg-slate-900 rounded-3xl max-w-xl w-full shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden text-xs flex flex-col max-h-[75vh]"
        onClick={(e) => e.stopPropagation()}
        onKeyDown={handleKeyDown}
      >
        {/* Search Input Bar */}
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-slate-100 dark:border-slate-800">
          <Search className="w-5 h-5 text-slate-400 dark:text-slate-500 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelectedIndex(0);
            }}
            placeholder="Type a command, course, assignment, or habit..."
            className="w-full bg-transparent text-sm font-medium text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 outline-none"
          />
          <div className="flex items-center gap-1">
            <kbd className="hidden sm:inline-block px-1.5 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-[10px] font-mono text-slate-500 dark:text-slate-400 border border-slate-200 dark:border-slate-700">
              ESC
            </kbd>
            <button
              onClick={onClose}
              className="p-1 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Results List */}
        <div className="overflow-y-auto p-2 space-y-1 divide-y divide-slate-100 dark:divide-slate-800/40">
          {allFiltered.length === 0 ? (
            <div className="py-12 text-center text-slate-400 dark:text-slate-500">
              <Command className="w-8 h-8 mx-auto mb-2 text-slate-300 dark:text-slate-600" />
              <p className="font-semibold text-slate-600 dark:text-slate-300">No matching commands or records found</p>
              <p className="text-[11px] mt-0.5">Try searching for "study", "exam", "budget", or "habit"</p>
            </div>
          ) : (
            <div className="space-y-0.5 pt-1">
              {allFiltered.map((item, idx) => {
                const isSelected = idx === selectedIndex;
                const IconComponent = item.icon || Layers;
                return (
                  <button
                    key={item.id || idx}
                    onClick={() => {
                      playClickSound();
                      item.action();
                    }}
                    onMouseEnter={() => setSelectedIndex(idx)}
                    className={`w-full flex items-center justify-between p-2.5 rounded-2xl text-left transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-blue-50 dark:bg-blue-950/50 text-blue-900 dark:text-blue-200'
                        : 'hover:bg-slate-50 dark:hover:bg-slate-800/60 text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${item.color || 'bg-slate-100 dark:bg-slate-800 text-slate-600'}`}>
                        <IconComponent className="w-4 h-4" />
                      </div>
                      <div className="min-w-0">
                        <span className="font-bold text-slate-900 dark:text-slate-100 block truncate text-xs">
                          {item.title}
                        </span>
                        <span className="text-[11px] text-slate-500 dark:text-slate-400 block truncate">
                          {item.subtitle}
                        </span>
                      </div>
                    </div>

                    <ArrowRight className={`w-3.5 h-3.5 shrink-0 transition-opacity ${isSelected ? 'opacity-100 text-blue-600 dark:text-blue-400' : 'opacity-0'}`} />
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Footer Hint Bar */}
        <div className="px-4 py-2 bg-slate-50 dark:bg-slate-800/50 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-[10px] text-slate-400 dark:text-slate-500">
          <div className="flex items-center gap-3">
            <span>
              <kbd className="px-1 py-0.5 rounded bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 font-mono">↑</kbd>{' '}
              <kbd className="px-1 py-0.5 rounded bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 font-mono">↓</kbd> Navigate
            </span>
            <span>
              <kbd className="px-1 py-0.5 rounded bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 font-mono">↵</kbd> Select
            </span>
          </div>
          <span>LifeHub Spotlight</span>
        </div>
      </div>
    </div>
  );
};
