import React, { useState, useMemo } from 'react';
import {
  Calendar as CalendarIcon,
  ChevronLeft,
  ChevronRight,
  Target,
  GraduationCap,
  Wallet,
  Clock,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  FolderGit2,
  ArrowUpRight,
  Filter
} from 'lucide-react';

export const DashboardCalendarWidget = ({ data, onNavigateTab }) => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDateStr, setSelectedDateStr] = useState(() => {
    return new Date().toISOString().split('T')[0];
  });
  const [categoryFilter, setCategoryFilter] = useState('all'); // 'all' | 'goals' | 'education' | 'finance' | 'events'

  // Extract and categorize all deadline items across the user's data store
  const allDeadlines = useMemo(() => {
    const list = [];

    // 1. Goals deadlines (Amber/Orange)
    (data?.goals || []).forEach((g) => {
      if (g.targetDate || g.deadline) {
        const dStr = (g.targetDate || g.deadline).split('T')[0];
        list.push({
          id: `goal_${g.id}`,
          title: g.title,
          subtitle: `${g.category || 'General'} Goal`,
          date: dStr,
          type: 'goals',
          typeLabel: 'Goal Deadline',
          color: 'amber',
          dotClass: 'bg-amber-500 ring-amber-400/40',
          badgeClass: 'bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 border-amber-200/80 dark:border-amber-800/80',
          tab: 'goals',
          progress: g.progress || 0,
        });
      }
    });

    // 2. Savings Goals target dates (Emerald/Green)
    (data?.savingsGoals || []).forEach((sg) => {
      if (sg.targetDate) {
        const dStr = sg.targetDate.split('T')[0];
        list.push({
          id: `savings_${sg.id}`,
          title: sg.title,
          subtitle: `Savings Target: ${data?.user?.currencySymbol || 'KSh'} ${(sg.targetAmount || 0).toLocaleString()}`,
          date: dStr,
          type: 'finance',
          typeLabel: 'Savings Target',
          color: 'emerald',
          dotClass: 'bg-emerald-500 ring-emerald-400/40',
          badgeClass: 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border-emerald-200/80 dark:border-emerald-800/80',
          tab: 'finance',
          progress: sg.targetAmount > 0 ? Math.round(((sg.currentAmount || 0) / sg.targetAmount) * 100) : 0,
        });
      }
    });

    // 3. Academic Assignments (Indigo/Blue)
    (data?.academicAssignments || []).forEach((asg) => {
      if (asg.dueDate) {
        const dStr = asg.dueDate.split('T')[0];
        list.push({
          id: `asg_${asg.id}`,
          title: asg.title,
          subtitle: asg.courseName || 'Academic Assignment',
          date: dStr,
          type: 'education',
          typeLabel: asg.priority === 'high' ? 'High-Priority Assignment' : 'Assignment Due',
          color: 'indigo',
          dotClass: 'bg-indigo-500 ring-indigo-400/40',
          badgeClass: 'bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 border-indigo-200/80 dark:border-indigo-800/80',
          tab: 'education',
          status: asg.status,
        });
      }
    });

    // 4. Academic / Portfolio Projects (Purple/Violet)
    (data?.academicProjects || []).forEach((proj) => {
      if (proj.deadline || proj.targetDate) {
        const dStr = (proj.deadline || proj.targetDate).split('T')[0];
        list.push({
          id: `proj_${proj.id}`,
          title: proj.title,
          subtitle: `${proj.category || 'Portfolio'} Milestone`,
          date: dStr,
          type: 'education',
          typeLabel: 'Project Milestone',
          color: 'purple',
          dotClass: 'bg-purple-500 ring-purple-400/40',
          badgeClass: 'bg-purple-50 dark:bg-purple-950/60 text-purple-700 dark:text-purple-300 border-purple-200/80 dark:border-purple-800/80',
          tab: 'education',
          completed: proj.completed,
        });
      }
    });

    // 5. Calendar Events (Teal/Cyan)
    const events = data?.events || data?.calendarEvents || [];
    events.forEach((ev) => {
      if (ev.date) {
        const dStr = ev.date.split('T')[0];
        list.push({
          id: `event_${ev.id}`,
          title: ev.title,
          subtitle: ev.time ? `${ev.time} • ${ev.category || 'Event'}` : (ev.category || 'Scheduled Event'),
          date: dStr,
          type: 'events',
          typeLabel: 'Calendar Event',
          color: 'teal',
          dotClass: 'bg-teal-500 ring-teal-400/40',
          badgeClass: 'bg-teal-50 dark:bg-teal-950/60 text-teal-700 dark:text-teal-300 border-teal-200/80 dark:border-teal-800/80',
          tab: 'calendar',
        });
      }
    });

    return list.sort((a, b) => new Date(a.date) - new Date(b.date));
  }, [data]);

  // Group deadlines by Date string YYYY-MM-DD
  const deadlinesByDate = useMemo(() => {
    const map = {};
    allDeadlines.forEach((item) => {
      if (!map[item.date]) {
        map[item.date] = [];
      }
      map[item.date].push(item);
    });
    return map;
  }, [allDeadlines]);

  // Calendar month rendering logic
  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const firstDayOfMonth = new Date(year, month, 1).getDay(); // 0 is Sunday
  // Adjust so Monday is first (0) and Sunday is 6
  const startingDayIndex = (firstDayOfMonth + 6) % 7;
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const daysInPrevMonth = new Date(year, month, 0).getDate();

  const prevMonth = () => {
    setCurrentDate(new Date(year, month - 1, 1));
  };

  const nextMonth = () => {
    setCurrentDate(new Date(year, month + 1, 1));
  };

  const jumpToToday = () => {
    const today = new Date();
    setCurrentDate(today);
    setSelectedDateStr(today.toISOString().split('T')[0]);
  };

  // Build the calendar matrix grid
  const calendarCells = useMemo(() => {
    const cells = [];

    // Previous month filler days
    for (let i = startingDayIndex - 1; i >= 0; i--) {
      const dayNum = daysInPrevMonth - i;
      const prevDate = new Date(year, month - 1, dayNum);
      const dateStr = prevDate.toISOString().split('T')[0];
      cells.push({
        dayNum,
        dateStr,
        isCurrentMonth: false,
        deadlines: deadlinesByDate[dateStr] || [],
      });
    }

    // Current month days
    for (let d = 1; d <= daysInMonth; d++) {
      const curDate = new Date(year, month, d);
      // Format to YYYY-MM-DD local safe
      const monthStr = String(month + 1).padStart(2, '0');
      const dayStr = String(d).padStart(2, '0');
      const dateStr = `${year}-${monthStr}-${dayStr}`;
      cells.push({
        dayNum: d,
        dateStr,
        isCurrentMonth: true,
        deadlines: deadlinesByDate[dateStr] || [],
      });
    }

    // Next month filler days to complete 35 or 42 grid
    const remaining = (7 - (cells.length % 7)) % 7;
    for (let n = 1; n <= remaining; n++) {
      const nextDate = new Date(year, month + 1, n);
      const dateStr = nextDate.toISOString().split('T')[0];
      cells.push({
        dayNum: n,
        dateStr,
        isCurrentMonth: false,
        deadlines: deadlinesByDate[dateStr] || [],
      });
    }

    return cells;
  }, [year, month, startingDayIndex, daysInMonth, daysInPrevMonth, deadlinesByDate]);

  const todayStr = new Date().toISOString().split('T')[0];

  // Filtered upcoming deadlines
  const filteredDeadlines = useMemo(() => {
    let list = allDeadlines;
    if (categoryFilter !== 'all') {
      list = list.filter((item) => item.type === categoryFilter);
    }
    return list;
  }, [allDeadlines, categoryFilter]);

  // Deadlines on the currently selected date
  const selectedDateDeadlines = deadlinesByDate[selectedDateStr] || [];

  // Relative deadline helper
  const getDeadlineRelative = (dateStr) => {
    const today = new Date(todayStr);
    const target = new Date(dateStr);
    const diffTime = target.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays === 0) return { label: 'Due Today', urgency: 'high' };
    if (diffDays === 1) return { label: 'Tomorrow', urgency: 'high' };
    if (diffDays < 0) return { label: `${Math.abs(diffDays)}d overdue`, urgency: 'overdue' };
    if (diffDays <= 7) return { label: `In ${diffDays} days`, urgency: 'medium' };
    return { label: `In ${Math.round(diffDays / 7)} weeks`, urgency: 'normal' };
  };

  const counts = {
    goals: allDeadlines.filter((d) => d.type === 'goals').length,
    finance: allDeadlines.filter((d) => d.type === 'finance').length,
    education: allDeadlines.filter((d) => d.type === 'education').length,
    events: allDeadlines.filter((d) => d.type === 'events').length,
  };

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 rounded-2xl p-4 sm:p-5 shadow-2xs space-y-4 transition-colors">
      {/* Calendar Header with Controls & Category Badges */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100 dark:border-slate-800">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-amber-50 dark:bg-amber-950/40 text-amber-600 dark:text-amber-400 flex items-center justify-center font-bold">
            <CalendarIcon className="w-4 h-4" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                LifeHub Schedule & Goals Deadlines
              </h3>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400">
                {allDeadlines.length} {allDeadlines.length === 1 ? 'Target' : 'Targets'}
              </span>
            </div>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              Track deadlines with color-coded goals, assignments & milestones
            </p>
          </div>
        </div>

        {/* Month Navigation Controls */}
        <div className="flex items-center gap-2">
          <button
            onClick={jumpToToday}
            className="px-2.5 py-1 text-[11px] font-bold rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 transition-colors cursor-pointer"
          >
            Today
          </button>
          <div className="flex items-center bg-slate-100 dark:bg-slate-800 rounded-lg p-0.5 border border-slate-200/80 dark:border-slate-700/60">
            <button
              onClick={prevMonth}
              className="p-1 rounded-md hover:bg-white dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 transition-all cursor-pointer"
              title="Previous Month"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="px-2 text-xs font-bold text-slate-800 dark:text-slate-200 min-w-[120px] text-center">
              {monthNames[month]} {year}
            </span>
            <button
              onClick={nextMonth}
              className="p-1 rounded-md hover:bg-white dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 transition-all cursor-pointer"
              title="Next Month"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Color Code Legend & Category Filter */}
      <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
        <span className="text-slate-400 dark:text-slate-500 text-[10px] font-semibold uppercase tracking-wider mr-1">
          Color Codes:
        </span>
        <button
          onClick={() => setCategoryFilter(categoryFilter === 'all' ? 'all' : 'all')}
          className={`px-2.5 py-1 rounded-lg font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
            categoryFilter === 'all'
              ? 'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900'
              : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700'
          }`}
        >
          <span>All ({allDeadlines.length})</span>
        </button>

        <button
          onClick={() => setCategoryFilter(categoryFilter === 'goals' ? 'all' : 'goals')}
          className={`px-2.5 py-1 rounded-lg font-semibold transition-all flex items-center gap-1.5 cursor-pointer border ${
            categoryFilter === 'goals'
              ? 'bg-amber-100 dark:bg-amber-950/80 border-amber-400 text-amber-800 dark:text-amber-200 font-bold'
              : 'bg-amber-50/70 dark:bg-amber-950/30 border-amber-200/60 dark:border-amber-800/40 text-amber-700 dark:text-amber-300'
          }`}
        >
          <span className="w-2 h-2 rounded-full bg-amber-500"></span>
          <span>Goals ({counts.goals})</span>
        </button>

        <button
          onClick={() => setCategoryFilter(categoryFilter === 'finance' ? 'all' : 'finance')}
          className={`px-2.5 py-1 rounded-lg font-semibold transition-all flex items-center gap-1.5 cursor-pointer border ${
            categoryFilter === 'finance'
              ? 'bg-emerald-100 dark:bg-emerald-950/80 border-emerald-400 text-emerald-800 dark:text-emerald-200 font-bold'
              : 'bg-emerald-50/70 dark:bg-emerald-950/30 border-emerald-200/60 dark:border-emerald-800/40 text-emerald-700 dark:text-emerald-300'
          }`}
        >
          <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
          <span>Savings ({counts.finance})</span>
        </button>

        <button
          onClick={() => setCategoryFilter(categoryFilter === 'education' ? 'all' : 'education')}
          className={`px-2.5 py-1 rounded-lg font-semibold transition-all flex items-center gap-1.5 cursor-pointer border ${
            categoryFilter === 'education'
              ? 'bg-indigo-100 dark:bg-indigo-950/80 border-indigo-400 text-indigo-800 dark:text-indigo-200 font-bold'
              : 'bg-indigo-50/70 dark:bg-indigo-950/30 border-indigo-200/60 dark:border-indigo-800/40 text-indigo-700 dark:text-indigo-300'
          }`}
        >
          <span className="w-2 h-2 rounded-full bg-indigo-500"></span>
          <span>Academics & Study ({counts.education})</span>
        </button>

        <button
          onClick={() => setCategoryFilter(categoryFilter === 'events' ? 'all' : 'events')}
          className={`px-2.5 py-1 rounded-lg font-semibold transition-all flex items-center gap-1.5 cursor-pointer border ${
            categoryFilter === 'events'
              ? 'bg-teal-100 dark:bg-teal-950/80 border-teal-400 text-teal-800 dark:text-teal-200 font-bold'
              : 'bg-teal-50/70 dark:bg-teal-950/30 border-teal-200/60 dark:border-teal-800/40 text-teal-700 dark:text-teal-300'
          }`}
        >
          <span className="w-2 h-2 rounded-full bg-teal-500"></span>
          <span>Events ({counts.events})</span>
        </button>
      </div>

      {/* Grid Split: Left = Month Calendar Matrix, Right = Selected Day & Upcoming Deadlines List */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
        {/* Month Grid (7 Columns) */}
        <div className="lg:col-span-7 space-y-1.5">
          {/* Weekday headers */}
          <div className="grid grid-cols-7 text-center text-[11px] font-bold text-slate-400 dark:text-slate-500 py-1">
            <span>Mon</span>
            <span>Tue</span>
            <span>Wed</span>
            <span>Thu</span>
            <span>Fri</span>
            <span className="text-sky-600 dark:text-sky-400">Sat</span>
            <span className="text-rose-600 dark:text-rose-400">Sun</span>
          </div>

          {/* Days Grid */}
          <div className="grid grid-cols-7 gap-1 sm:gap-1.5 text-xs">
            {calendarCells.map((cell, idx) => {
              const isToday = cell.dateStr === todayStr;
              const isSelected = cell.dateStr === selectedDateStr;
              const hasDeadlines = cell.deadlines.length > 0;

              return (
                <button
                  key={`${cell.dateStr}_${idx}`}
                  onClick={() => setSelectedDateStr(cell.dateStr)}
                  className={`min-h-[54px] sm:min-h-[62px] p-1 sm:p-1.5 rounded-xl border flex flex-col justify-between text-left transition-all cursor-pointer relative group ${
                    isSelected
                      ? 'border-slate-900 dark:border-slate-200 bg-slate-900/5 dark:bg-slate-100/10 ring-2 ring-slate-900/20 dark:ring-slate-100/20 font-bold'
                      : isToday
                      ? 'border-sky-400 dark:border-sky-500 bg-sky-50/50 dark:bg-sky-950/30'
                      : cell.isCurrentMonth
                      ? 'border-slate-200/70 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/30 hover:border-slate-300 dark:hover:border-slate-700 hover:bg-slate-100/60 dark:hover:bg-slate-800/60'
                      : 'border-transparent text-slate-300 dark:text-slate-600 bg-transparent hover:bg-slate-50 dark:hover:bg-slate-800/20 opacity-60'
                  }`}
                >
                  {/* Date number */}
                  <div className="flex items-center justify-between">
                    <span
                      className={`text-[11px] font-semibold px-1.5 py-0.5 rounded-md ${
                        isToday
                          ? 'bg-sky-600 text-white font-bold'
                          : isSelected
                          ? 'text-slate-900 dark:text-slate-100 font-bold'
                          : cell.isCurrentMonth
                          ? 'text-slate-700 dark:text-slate-300'
                          : 'text-slate-400 dark:text-slate-600'
                      }`}
                    >
                      {cell.dayNum}
                    </span>

                    {hasDeadlines && (
                      <span className="text-[9px] font-bold px-1 rounded-full bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300 hidden sm:inline">
                        {cell.deadlines.length}
                      </span>
                    )}
                  </div>

                  {/* Multi-Colored Deadline Indicators on the Day Cell */}
                  {hasDeadlines && (
                    <div className="flex flex-wrap items-center gap-1 pt-1">
                      {cell.deadlines.slice(0, 3).map((dl, dIdx) => (
                        <span
                          key={dIdx}
                          className={`w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full ring-1 ${dl.dotClass}`}
                          title={`${dl.typeLabel}: ${dl.title}`}
                        />
                      ))}
                      {cell.deadlines.length > 3 && (
                        <span className="text-[8px] font-bold text-slate-500">
                          +{cell.deadlines.length - 3}
                        </span>
                      )}
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Details Panel: Selected Date Targets & Upcoming Focus */}
        <div className="lg:col-span-5 space-y-3">
          <div className="bg-slate-50 dark:bg-slate-800/50 border border-slate-200/80 dark:border-slate-700/60 rounded-xl p-3.5 space-y-3">
            {/* Selected Date Header */}
            <div className="flex items-center justify-between pb-2 border-b border-slate-200 dark:border-slate-700">
              <div className="flex items-center gap-2">
                <Clock className="w-3.5 h-3.5 text-slate-500 dark:text-slate-400" />
                <span className="text-xs font-bold text-slate-800 dark:text-slate-200">
                  {selectedDateStr === todayStr ? 'Today • ' : ''}
                  {new Date(selectedDateStr + 'T00:00:00').toLocaleDateString(undefined, {
                    weekday: 'short',
                    month: 'short',
                    day: 'numeric',
                    year: 'numeric',
                  })}
                </span>
              </div>
              <span className="text-[10px] font-semibold text-slate-500">
                {selectedDateDeadlines.length} {selectedDateDeadlines.length === 1 ? 'Deadline' : 'Deadlines'}
              </span>
            </div>

            {/* Target items on selected date */}
            {selectedDateDeadlines.length > 0 ? (
              <div className="space-y-2">
                {selectedDateDeadlines.map((item) => {
                  const rel = getDeadlineRelative(item.date);
                  return (
                    <div
                      key={item.id}
                      onClick={() => onNavigateTab && onNavigateTab(item.tab)}
                      className="p-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700/80 hover:border-slate-300 dark:hover:border-slate-600 transition-all cursor-pointer group shadow-2xs"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex items-center gap-1.5">
                          <span className={`w-2 h-2 rounded-full ${item.dotClass}`} />
                          <span className="text-xs font-bold text-slate-900 dark:text-slate-100 group-hover:text-sky-600 dark:group-hover:text-sky-400 transition-colors">
                            {item.title}
                          </span>
                        </div>
                        <ArrowUpRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-slate-600 dark:group-hover:text-slate-200 shrink-0" />
                      </div>

                      <div className="flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400 mt-1.5">
                        <span>{item.subtitle}</span>
                        <span className={`px-2 py-0.5 rounded-md font-bold text-[10px] border ${item.badgeClass}`}>
                          {item.typeLabel}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="py-4 text-center text-xs text-slate-400 dark:text-slate-500">
                No target deadlines scheduled on this date.
              </div>
            )}
          </div>

          {/* Next 3 Upcoming Deadlines across all pillars */}
          <div className="space-y-2 pt-1">
            <div className="flex items-center justify-between text-xs font-bold text-slate-600 dark:text-slate-400 px-1">
              <span>Next Upcoming Deadlines</span>
              <button
                onClick={() => onNavigateTab && onNavigateTab('calendar')}
                className="text-[11px] text-sky-600 dark:text-sky-400 hover:underline"
              >
                Full Calendar →
              </button>
            </div>

            {filteredDeadlines.slice(0, 3).map((item) => {
              const rel = getDeadlineRelative(item.date);
              return (
                <div
                  key={item.id}
                  onClick={() => {
                    setSelectedDateStr(item.date);
                    if (new Date(item.date).getMonth() !== month) {
                      setCurrentDate(new Date(item.date));
                    }
                  }}
                  className="p-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/60 transition-all cursor-pointer flex items-center justify-between gap-3 text-xs group"
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <span className={`w-2.5 h-2.5 rounded-full shrink-0 ${item.dotClass}`} />
                    <div className="truncate">
                      <div className="font-semibold text-slate-900 dark:text-slate-100 truncate group-hover:text-sky-600 dark:group-hover:text-sky-400">
                        {item.title}
                      </div>
                      <div className="text-[10px] text-slate-400 dark:text-slate-500 truncate">
                        {item.subtitle} • {item.date}
                      </div>
                    </div>
                  </div>

                  <span
                    className={`text-[10px] font-bold px-2 py-0.5 rounded-md whitespace-nowrap border shrink-0 ${
                      rel.urgency === 'high' || rel.urgency === 'overdue'
                        ? 'bg-rose-50 dark:bg-rose-950/60 text-rose-700 dark:text-rose-400 border-rose-200 dark:border-rose-800 animate-pulse'
                        : item.badgeClass
                    }`}
                  >
                    {rel.label}
                  </span>
                </div>
              );
            })}

            {filteredDeadlines.length === 0 && (
              <div className="py-3 text-center text-xs text-slate-400 dark:text-slate-500 border border-dashed border-slate-200 dark:border-slate-800 rounded-xl">
                No active deadlines found. Add goals or assignments to see them color-coded here!
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
