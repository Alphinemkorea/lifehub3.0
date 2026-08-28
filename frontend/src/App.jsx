import React, { useState, useEffect } from 'react';
import { Header } from './components/Header.jsx';
import { Sidebar } from './components/Sidebar.jsx';
import { MobileNav } from './components/MobileNav.jsx';
import { HomeDashboard } from './components/HomeDashboard.jsx';
import { FinanceModule } from './components/FinanceModule.jsx';
import { EducationModule } from './components/EducationModule.jsx';
import { CareerModule } from './components/CareerModule.jsx';
import { HealthModule } from './components/HealthModule.jsx';
import { SocialModule } from './components/SocialModule.jsx';
import { GoalsModule } from './components/GoalsModule.jsx';
import { CalendarModule } from './components/CalendarModule.jsx';
import { WeeklyReviewModule } from './components/WeeklyReviewModule.jsx';
import { AnalyticsModule } from './components/AnalyticsModule.jsx';
import { LifeHubAIModule } from './components/LifeHubAIModule.jsx';
import { SettingsModule } from './components/SettingsModule.jsx';
import { ConnectionsModule } from './components/ConnectionsModule.jsx';
import { GlobalQuickAdd } from './components/GlobalQuickAdd.jsx';
import { FloatingActionButton } from './components/FloatingActionButton.jsx';
import { AuthModal } from './components/AuthModal.jsx';
import { PortfolioShowcaseModal } from './components/PortfolioShowcaseModal.jsx';
import { OnboardingFlow } from './components/OnboardingFlow.jsx';
import { AppBackground } from './components/AppBackground.jsx';
import { CommandPaletteModal } from './components/CommandPaletteModal.jsx';
import { LifeScoreDebriefModal } from './components/LifeScoreDebriefModal.jsx';
import { AchievementsTrophyCaseModal } from './components/AchievementsTrophyCaseModal.jsx';
import { DataBackupModal } from './components/DataBackupModal.jsx';
import { triggerCelebrationConfetti } from './utils/confetti.js';
import { playSuccessChime, playClickSound, playLevelUpSound } from './utils/audioEffects.js';
import {
  loadLifeHubData,
  saveLifeHubData,
  resetLifeHubData,
  getActiveUserId,
  setActiveUserId,
} from './utils/storage.js';

export function App() {
  const [activeUserId, setActiveUser] = useState(() => getActiveUserId());
  const [data, setData] = useState(() => loadLifeHubData(getActiveUserId()));
  const [activeTab, setActiveTab] = useState('home');
  const [isQuickAddOpen, setIsQuickAddOpen] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [isPortfolioOpen, setIsPortfolioOpen] = useState(false);
  const [isOnboardingOpen, setIsOnboardingOpen] = useState(() => {
    try {
      const hasOnboarded = localStorage.getItem('lifehub_has_onboarded');
      return hasOnboarded !== 'true';
    } catch {
      return true;
    }
  });
  const [onboardingInitialStep, setOnboardingInitialStep] = useState('splash');
  
  // Power User & Polish Modals
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false);
  const [isLifeScoreOpen, setIsLifeScoreOpen] = useState(false);
  const [isTrophyCaseOpen, setIsTrophyCaseOpen] = useState(false);
  const [isBackupOpen, setIsBackupOpen] = useState(false);

  // Global Keyboard Listener for Cmd+K / Ctrl+K
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsCommandPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Global theme state management (with localStorage & DOM class sync)
  const [theme, setTheme] = useState(() => {
    try {
      const saved = localStorage.getItem('lifehub_theme');
      if (saved === 'dark' || saved === 'light') return saved;
      return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    } catch {
      return 'light';
    }
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
      root.setAttribute('data-theme', 'dark');
    } else {
      root.classList.remove('dark');
      root.setAttribute('data-theme', 'light');
    }
    try {
      localStorage.setItem('lifehub_theme', theme);
    } catch (err) {
      console.warn('Could not save theme to localStorage', err);
    }
  }, [theme]);

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  // Sync to local storage per active user on state change
  useEffect(() => {
    if (data && activeUserId) {
      saveLifeHubData(data, activeUserId);
    }
  }, [data, activeUserId]);

  // Handle switching active user account / partition
  const handleSwitchUser = (newUserId) => {
    setActiveUserId(newUserId);
    setActiveUser(newUserId);
    const newData = loadLifeHubData(newUserId);
    setData(newData);
  };

  const handleUpdateUserProfile = (newProfile) => {
    setData((prev) => ({
      ...prev,
      user: { ...(prev.user || {}), ...newProfile },
    }));
  };

  // Focus item actions
  const handleToggleFocus = (id) => {
    setData((prev) => {
      const target = (prev.focusItems || []).find((item) => item.id === id);
      const willBeCompleted = target ? !target.completed : false;
      if (willBeCompleted) {
        playSuccessChime();
        triggerCelebrationConfetti('stars');
      } else {
        playClickSound();
      }
      return {
        ...prev,
        focusItems: (prev.focusItems || []).map((item) =>
          item.id === id ? { ...item, completed: !item.completed } : item
        ),
      };
    });
  };

  const handleAddFocus = (text, area) => {
    const newItem = {
      id: 'f_' + Date.now(),
      text,
      area: area || 'education',
      completed: false,
    };
    setData((prev) => ({
      ...prev,
      focusItems: [newItem, ...(prev.focusItems || [])],
    }));
  };

  const handleDeleteFocus = (id) => {
    setData((prev) => ({
      ...prev,
      focusItems: (prev.focusItems || []).filter((item) => item.id !== id),
    }));
  };

  // Finance Actions
  const handleAddAccount = (newAcc) => {
    setData((prev) => ({
      ...prev,
      accounts: [...(prev.accounts || []), { ...newAcc, id: 'acc_' + Date.now() }],
    }));
  };

  const handleDeleteAccount = (id) => {
    setData((prev) => ({
      ...prev,
      accounts: (prev.accounts || []).filter((a) => a.id !== id),
    }));
  };

  const handleAddTransaction = (newTx) => {
    const txWithId = { ...newTx, id: 'tx_' + Date.now() };
    setData((prev) => {
      let updatedAccounts = prev.accounts || [];
      if (txWithId.accountId) {
        updatedAccounts = updatedAccounts.map((acc) => {
          if (acc.id === txWithId.accountId) {
            const diff = txWithId.type === 'income' ? txWithId.amount : -txWithId.amount;
            return { ...acc, balance: (acc.balance || 0) + diff };
          }
          return acc;
        });
      }

      return {
        ...prev,
        accounts: updatedAccounts,
        transactions: [txWithId, ...(prev.transactions || [])],
      };
    });
  };

  const handleDeleteTransaction = (id) => {
    setData((prev) => ({
      ...prev,
      transactions: (prev.transactions || []).filter((t) => t.id !== id),
    }));
  };

  const handleAddSavingsGoal = (newGoal) => {
    setData((prev) => ({
      ...prev,
      savingsGoals: [...(prev.savingsGoals || []), { ...newGoal, id: 'sg_' + Date.now() }],
    }));
  };

  const handleUpdateSavingsGoalAmount = (goalId, deltaAmount) => {
    setData((prev) => ({
      ...prev,
      savingsGoals: (prev.savingsGoals || []).map((g) =>
        g.id === goalId
          ? { ...g, currentAmount: Math.max(0, (g.currentAmount || 0) + deltaAmount) }
          : g
      ),
    }));
  };

  const handleDeleteSavingsGoal = (id) => {
    setData((prev) => ({
      ...prev,
      savingsGoals: (prev.savingsGoals || []).filter((g) => g.id !== id),
    }));
  };

  // Education Actions (Academic Courses, Projects, Assignments, Study Sessions, Side Quests)
  const handleAddAcademicCourse = (newCourse) => {
    setData((prev) => ({
      ...prev,
      academicCourses: [{ ...newCourse, id: 'crs_' + Date.now() }, ...(prev.academicCourses || [])],
    }));
  };

  const handleAddAcademicAssignment = (newAsg) => {
    setData((prev) => ({
      ...prev,
      academicAssignments: [{ ...newAsg, id: 'asg_' + Date.now() }, ...(prev.academicAssignments || [])],
    }));
  };

  const handleToggleAssignmentStatus = (asgId) => {
    setData((prev) => {
      const target = (prev.academicAssignments || []).find((a) => a.id === asgId);
      const willBeCompleted = target ? target.status !== 'completed' : false;
      if (willBeCompleted) {
        playSuccessChime();
        triggerCelebrationConfetti('fireworks');
      } else {
        playClickSound();
      }
      return {
        ...prev,
        academicAssignments: (prev.academicAssignments || []).map((a) =>
          a.id === asgId
            ? { ...a, status: a.status === 'completed' ? 'in_progress' : 'completed' }
            : a
        ),
      };
    });
  };

  const handleAddAcademicProject = (newProj) => {
    setData((prev) => ({
      ...prev,
      academicProjects: [{ ...newProj, id: 'proj_' + Date.now() }, ...(prev.academicProjects || [])],
    }));
  };

  const handleAddStudySession = (newSession) => {
    setData((prev) => ({
      ...prev,
      studySessions: [{ ...newSession, id: 'ss_' + Date.now() }, ...(prev.studySessions || [])],
    }));
  };

  const handleToggleSubSkill = (questId, skillId) => {
    setData((prev) => ({
      ...prev,
      sideQuests: (prev.sideQuests || []).map((q) => {
        if (q.id === questId) {
          const updatedSkills = (q.subSkills || q.skills || []).map((s) =>
            s.id === skillId ? { ...s, done: !s.done, completed: !s.completed } : s
          );
          const completedCount = updatedSkills.filter((s) => s.done || s.completed).length;
          const progress = updatedSkills.length > 0
            ? Math.round((completedCount / updatedSkills.length) * 100)
            : 0;
          return { ...q, subSkills: updatedSkills, skills: updatedSkills, progress, progressPercent: progress };
        }
        return q;
      }),
    }));
  };

  const handleAddSubSkill = (questId, skillName) => {
    setData((prev) => ({
      ...prev,
      sideQuests: (prev.sideQuests || []).map((q) => {
        if (q.id === questId) {
          const newSkill = {
            id: 'sk_' + Date.now(),
            name: skillName,
            done: false,
            completed: false,
          };
          const updatedSkills = [...(q.subSkills || q.skills || []), newSkill];
          const completedCount = updatedSkills.filter((s) => s.done || s.completed).length;
          const progress = Math.round((completedCount / updatedSkills.length) * 100);
          return { ...q, subSkills: updatedSkills, skills: updatedSkills, progress, progressPercent: progress };
        }
        return q;
      }),
    }));
  };

  const handleAddSideQuest = (title) => {
    const newQuest = {
      id: 'quest_' + Date.now(),
      title,
      progress: 0,
      subSkills: [],
    };
    setData((prev) => ({
      ...prev,
      sideQuests: [newQuest, ...(prev.sideQuests || [])],
    }));
  };

  // Career Actions
  const handleAddJobApplication = (newJob) => {
    setData((prev) => ({
      ...prev,
      jobApplications: [{ ...newJob, id: 'job_' + Date.now() }, ...(prev.jobApplications || [])],
    }));
  };

  const handleUpdateJobStatus = (id, newStatus) => {
    setData((prev) => ({
      ...prev,
      jobApplications: (prev.jobApplications || []).map((j) =>
        j.id === id ? { ...j, status: newStatus } : j
      ),
    }));
  };

  const handleDeleteJobApplication = (id) => {
    setData((prev) => ({
      ...prev,
      jobApplications: (prev.jobApplications || []).filter((j) => j.id !== id),
    }));
  };

  const handleAddPortfolioProject = (newProj) => {
    setData((prev) => ({
      ...prev,
      portfolioProjects: [{ ...newProj, id: 'proj_' + Date.now() }, ...(prev.portfolioProjects || [])],
    }));
  };

  const handleDeletePortfolioProject = (id) => {
    setData((prev) => ({
      ...prev,
      portfolioProjects: (prev.portfolioProjects || []).filter((p) => p.id !== id),
    }));
  };

  // Health Actions
  const handleUpdateHealthProfile = (newProfile) => {
    setData((prev) => ({
      ...prev,
      healthProfile: { ...(prev.healthProfile || {}), ...newProfile },
    }));
  };

  const handleAddDailyHealthLog = (newLog) => {
    setData((prev) => ({
      ...prev,
      dailyHealthLogs: [{ ...newLog, id: 'hl_' + Date.now() }, ...(prev.dailyHealthLogs || [])],
    }));
  };

  const handleAddWeightLog = (weightKg) => {
    const newEntry = {
      id: 'wl_' + Date.now(),
      date: new Date().toISOString().split('T')[0],
      weightKg: Number(weightKg),
    };
    setData((prev) => ({
      ...prev,
      healthProfile: {
        ...(prev.healthProfile || {}),
        weightKg: Number(weightKg),
      },
      weightLogs: [newEntry, ...(prev.weightLogs || [])],
    }));
  };

  // Social & LifeLoop Actions
  const handleAddJournalEntry = (newEntry) => {
    setData((prev) => ({
      ...prev,
      journalEntries: [{ ...newEntry, id: 'je_' + Date.now() }, ...(prev.journalEntries || [])],
    }));
  };

  const handleDeleteJournalEntry = (id) => {
    setData((prev) => ({
      ...prev,
      journalEntries: (prev.journalEntries || []).filter((entry) => entry.id !== id),
    }));
  };

  const handleAddCircleFriend = (newFriend) => {
    setData((prev) => ({
      ...prev,
      circleFriends: [{ ...newFriend, id: 'cf_' + Date.now() }, ...(prev.circleFriends || [])],
    }));
  };

  const handleDeleteCircleFriend = (id) => {
    setData((prev) => ({
      ...prev,
      circleFriends: (prev.circleFriends || []).filter((f) => f.id !== id),
    }));
  };

  const handleLogContactDate = (id) => {
    const today = new Date().toISOString().split('T')[0];
    setData((prev) => ({
      ...prev,
      circleFriends: (prev.circleFriends || []).map((f) =>
        f.id === id ? { ...f, lastContactDate: today } : f
      ),
    }));
  };

  const handleAddLifeLoopSpace = (newSpace) => {
    setData((prev) => ({
      ...prev,
      lifeLoopSpaces: [{ ...newSpace, id: 'space_' + Date.now() }, ...(prev.lifeLoopSpaces || [])],
    }));
  };

  // Goals & Habits Actions
  const handleAddGoal = (newGoal) => {
    setData((prev) => ({
      ...prev,
      goals: [{ ...newGoal, id: 'goal_' + Date.now() }, ...(prev.goals || [])],
    }));
  };

  const handleUpdateGoalProgress = (id, newProgress) => {
    setData((prev) => ({
      ...prev,
      goals: (prev.goals || []).map((g) =>
        g.id === id ? { ...g, progressPercent: newProgress, progress: newProgress } : g
      ),
    }));
  };

  const handleDeleteGoal = (id) => {
    setData((prev) => ({
      ...prev,
      goals: (prev.goals || []).filter((g) => g.id !== id),
    }));
  };

  const handleAddHabit = (newHabit) => {
    setData((prev) => ({
      ...prev,
      habits: [
        {
          ...newHabit,
          id: 'habit_' + Date.now(),
          streakDays: 1,
          completedToday: true,
          completedDates: [new Date().toISOString().split('T')[0]],
        },
        ...(prev.habits || []),
      ],
    }));
  };

  const handleToggleHabitToday = (id) => {
    const today = new Date().toISOString().split('T')[0];
    setData((prev) => {
      const target = (prev.habits || []).find((h) => h.id === id);
      const willBeCompleted = target ? !target.completedToday : false;
      if (willBeCompleted) {
        playSuccessChime();
        triggerCelebrationConfetti('fireworks');
      } else {
        playClickSound();
      }
      return {
        ...prev,
        habits: (prev.habits || []).map((h) => {
          if (h.id === id) {
            const isDone = h.completedToday;
            const newStreak = isDone ? Math.max(0, (h.streakDays || 1) - 1) : (h.streakDays || 0) + 1;
            return { ...h, completedToday: !isDone, streakDays: newStreak };
          }
          return h;
        }),
      };
    });
  };

  const handleDeleteHabit = (id) => {
    setData((prev) => ({
      ...prev,
      habits: (prev.habits || []).filter((h) => h.id !== id),
    }));
  };

  const handleAddTask = (newTask) => {
    setData((prev) => ({
      ...prev,
      tasks: [
        { ...newTask, id: 'task_' + Date.now(), completed: false },
        ...(prev.tasks || []),
      ],
    }));
  };

  const handleToggleTask = (id) => {
    setData((prev) => {
      const target = (prev.tasks || []).find((t) => t.id === id);
      const willBeCompleted = target ? !target.completed : false;
      if (willBeCompleted) {
        playSuccessChime();
        triggerCelebrationConfetti('stars');
      } else {
        playClickSound();
      }
      return {
        ...prev,
        tasks: (prev.tasks || []).map((t) =>
          t.id === id ? { ...t, completed: !t.completed } : t
        ),
      };
    });
  };

  const handleDeleteTask = (id) => {
    setData((prev) => ({
      ...prev,
      tasks: (prev.tasks || []).filter((t) => t.id !== id),
    }));
  };

  // Calendar Actions
  const handleAddEvent = (newEvent) => {
    const eventWithId = { ...newEvent, id: 'ev_' + Date.now() };
    setData((prev) => ({
      ...prev,
      events: [eventWithId, ...(prev.events || prev.calendarEvents || [])],
      calendarEvents: [eventWithId, ...(prev.calendarEvents || prev.events || [])],
    }));
  };

  const handleDeleteEvent = (id) => {
    setData((prev) => ({
      ...prev,
      events: (prev.events || []).filter((e) => e.id !== id),
      calendarEvents: (prev.calendarEvents || []).filter((e) => e.id !== id),
    }));
  };

  // Weekly Review Actions
  const handleAddWeeklyReview = (newRev) => {
    setData((prev) => ({
      ...prev,
      weeklyReviews: [{ ...newRev, id: 'wr_' + Date.now() }, ...(prev.weeklyReviews || [])],
    }));
  };

  // AI Suggestions
  const handleAcceptAISuggestion = (suggestion) => {
    handleAddFocus(suggestion.recommendation, suggestion.area);
    setData((prev) => ({
      ...prev,
      aiSuggestions: (prev.aiSuggestions || []).map((s) =>
        s.id === suggestion.id ? { ...s, status: 'accepted' } : s
      ),
    }));
  };

  const handleIgnoreAISuggestion = (id) => {
    setData((prev) => ({
      ...prev,
      aiSuggestions: (prev.aiSuggestions || []).map((s) =>
        s.id === id ? { ...s, status: 'ignored' } : s
      ),
    }));
  };

  // AI Structured Plan Provisioning
  const handleCommitAIPlan = (plan) => {
    if (!plan) return;

    setData((prev) => {
      const now = Date.now();
      const todayStr = new Date().toISOString().split('T')[0];

      // 1. Create Goal in goals
      const newGoal = {
        id: 'goal_' + now,
        title: plan.goal?.title || plan.planTitle || 'AI-Generated Goal',
        category: plan.category || 'Personal',
        targetDate: plan.goal?.deadline || '2026-12-15',
        progressPercent: 0,
        progress: 0,
        description: plan.goal?.description || plan.weeklySummary || '',
        milestones: (plan.milestones || []).map((m, idx) => ({
          id: `ms_${now}_${idx}`,
          title: m.title,
          completed: false,
          targetDate: m.targetDate,
        })),
        createdAt: todayStr,
      };

      // 2. If Finance, also add to savingsGoals
      let updatedSavingsGoals = [...(prev.savingsGoals || [])];
      if (
        plan.category === 'finance' ||
        plan.budgetAdjustment ||
        (plan.goal?.targetValue && plan.goal?.targetValue.includes('KSh')) ||
        (plan.goal?.title && /save|laptop|fund|money/i.test(plan.goal.title))
      ) {
        const targetNumber = parseInt((plan.goal?.targetValue || '').replace(/[^\d]/g, ''), 10) || 80000;
        const newSavingsGoal = {
          id: 'sg_' + now,
          title: plan.goal?.title || plan.planTitle || 'Savings Goal',
          targetAmount: targetNumber,
          currentAmount: 0,
          currency: prev.user?.currencySymbol || 'KSh',
          deadline: plan.goal?.deadline || '2026-12-15',
          category: 'Tech / Life Investment',
          color: 'purple',
          notes: plan.whyThisWorks || 'Generated by LifeHub AI',
        };
        updatedSavingsGoals = [newSavingsGoal, ...updatedSavingsGoals];
      }

      // 3. Create Tasks
      const newTasks = (plan.tasksToCreate || []).map((t, idx) => ({
        id: `task_${now}_${idx}`,
        title: t.title,
        priority: t.priority || 'high',
        dueDate: t.dueDate || 'This Week',
        completed: false,
        category: plan.category || 'General',
        createdAt: todayStr,
      }));

      // 4. Create Habits
      const newHabits = (plan.habitsToCreate || []).map((h, idx) => ({
        id: `habit_${now}_${idx}`,
        title: h.title,
        frequency: h.frequency || 'daily',
        category: plan.category || 'Growth',
        streakDays: 0,
        completedToday: false,
        completedDates: [],
        createdAt: todayStr,
      }));

      // 5. Create Calendar Events
      const newEvents = (plan.calendarEventsToSchedule || []).map((ev, idx) => ({
        id: `ev_${now}_${idx}`,
        title: ev.title,
        date: ev.date || todayStr,
        time: ev.time || '18:00',
        type: ev.type || 'focus',
        description: plan.whyThisWorks || 'LifeHub AI plan session',
      }));

      return {
        ...prev,
        goals: [newGoal, ...(prev.goals || [])],
        savingsGoals: updatedSavingsGoals,
        tasks: [...newTasks, ...(prev.tasks || [])],
        habits: [...newHabits, ...(prev.habits || [])],
        events: [...newEvents, ...(prev.events || prev.calendarEvents || [])],
        calendarEvents: [...newEvents, ...(prev.calendarEvents || prev.events || [])],
      };
    });
  };

  const handleResetData = () => {
    const fresh = resetLifeHubData(activeUserId);
    setData(fresh);
  };

  // External Sync
  const handleSyncGitHub = () => {
    setData((prev) => ({
      ...prev,
      integrations: {
        ...(prev.integrations || {}),
        todayCommits: ((prev.integrations?.todayCommits || 0) + 1),
        devStreakDays: (prev.integrations?.devStreakDays || 18),
      },
    }));
  };

  const handleSyncGoogleCalendar = () => {
    setData((prev) => ({ ...prev }));
  };

  return (
    <div className="min-h-screen bg-transparent text-slate-900 dark:text-slate-100 flex flex-col font-sans antialiased transition-colors duration-150 relative">
      {/* Dynamic Page-Matching Adaptive Background */}
      <AppBackground activeTab={activeTab} theme={theme} />

      {/* Top Universal App Header */}
      <Header
        user={data?.user}
        activeTab={activeTab}
        theme={theme}
        onToggleTheme={handleToggleTheme}
        onOpenAI={() => setActiveTab('ai')}
        onOpenQuickAdd={() => setIsQuickAddOpen(true)}
        onOpenAuthModal={() => {
          setOnboardingInitialStep('auth');
          setIsOnboardingOpen(true);
        }}
        onOpenPortfolioModal={() => setIsPortfolioOpen(true)}
        onOpenCommandPalette={() => setIsCommandPaletteOpen(true)}
        onOpenLifeScore={() => setIsLifeScoreOpen(true)}
        onOpenTrophyCase={() => setIsTrophyCaseOpen(true)}
      />

      <div className="flex-1 flex max-w-7xl w-full mx-auto px-2.5 sm:px-6 lg:px-8 py-3 sm:py-6 gap-4 sm:gap-6">
        {/* Persistent Desktop Sidebar */}
        <Sidebar
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          user={data?.user}
          pendingAISuggestionsCount={(data?.aiSuggestions || []).filter((s) => s.status === 'pending').length}
          devStreakDays={data?.integrations?.devStreakDays || 0}
          onOpenCustomizer={() => {
            setOnboardingInitialStep('pillars');
            setIsOnboardingOpen(true);
          }}
        />

        {/* Dynamic Main Workspace Container */}
        <main className="flex-1 min-w-0 pb-16 md:pb-6">
          {activeTab === 'home' && (
            <HomeDashboard
              data={data}
              onToggleFocus={handleToggleFocus}
              onAddFocus={handleAddFocus}
              onDeleteFocus={handleDeleteFocus}
              onNavigateTab={setActiveTab}
              onAcceptAISuggestion={handleAcceptAISuggestion}
              onIgnoreAISuggestion={handleIgnoreAISuggestion}
              onOpenAuthModal={() => {
                setOnboardingInitialStep('auth');
                setIsOnboardingOpen(true);
              }}
              onOpenPortfolioModal={() => setIsPortfolioOpen(true)}
              onOpenLifeScore={() => setIsLifeScoreOpen(true)}
              onOpenTrophyCase={() => setIsTrophyCaseOpen(true)}
              onOpenCommandPalette={() => setIsCommandPaletteOpen(true)}
              onOpenBackup={() => setIsBackupOpen(true)}
            />
          )}

          {activeTab === 'finance' && (
            <FinanceModule
              data={data}
              onAddAccount={handleAddAccount}
              onDeleteAccount={handleDeleteAccount}
              onAddTransaction={handleAddTransaction}
              onDeleteTransaction={handleDeleteTransaction}
              onAddSavingsGoal={handleAddSavingsGoal}
              onUpdateSavingsGoalAmount={handleUpdateSavingsGoalAmount}
              onDeleteSavingsGoal={handleDeleteSavingsGoal}
            />
          )}

          {activeTab === 'education' && (
            <EducationModule
              data={data}
              onToggleSubSkill={handleToggleSubSkill}
              onAddSubSkill={handleAddSubSkill}
              onAddSideQuest={handleAddSideQuest}
              onAddAcademicCourse={handleAddAcademicCourse}
              onAddAcademicAssignment={handleAddAcademicAssignment}
              onToggleAssignmentStatus={handleToggleAssignmentStatus}
              onAddAcademicProject={handleAddAcademicProject}
              onAddStudySession={handleAddStudySession}
            />
          )}

          {activeTab === 'career' && (
            <CareerModule
              jobApplications={data?.jobApplications || []}
              portfolioProjects={data?.academicProjects || data?.portfolioProjects || []}
              currencySymbol={data?.user?.currencySymbol || 'KSh'}
              onAddJobApplication={handleAddJobApplication}
              onUpdateJobStatus={handleUpdateJobStatus}
              onDeleteJobApplication={handleDeleteJobApplication}
              onAddPortfolioProject={handleAddPortfolioProject}
              onDeletePortfolioProject={handleDeletePortfolioProject}
            />
          )}

          {activeTab === 'health' && (
            <HealthModule
              data={data}
              onUpdateHealthProfile={handleUpdateHealthProfile}
              onAddDailyHealthLog={handleAddDailyHealthLog}
              onAddWeightLog={handleAddWeightLog}
              onAddHabit={handleAddHabit}
              onAddTask={handleAddTask}
            />
          )}

          {activeTab === 'social' && (
            <SocialModule
              data={data}
              onAddJournalEntry={handleAddJournalEntry}
              onDeleteJournalEntry={handleDeleteJournalEntry}
              onAddCircleFriend={handleAddCircleFriend}
              onDeleteCircleFriend={handleDeleteCircleFriend}
              onLogContactDate={handleLogContactDate}
              onAddLifeLoopSpace={handleAddLifeLoopSpace}
            />
          )}

          {activeTab === 'goals' && (
            <GoalsModule
              goals={data?.goals || []}
              habits={data?.habits || []}
              tasks={data?.tasks || []}
              savingsGoals={data?.savingsGoals || []}
              currencySymbol={data?.user?.currencySymbol || 'KSh'}
              onAddGoal={handleAddGoal}
              onUpdateGoalProgress={handleUpdateGoalProgress}
              onDeleteGoal={handleDeleteGoal}
              onAddHabit={handleAddHabit}
              onToggleHabitToday={handleToggleHabitToday}
              onDeleteHabit={handleDeleteHabit}
              onAddTask={handleAddTask}
              onToggleTask={handleToggleTask}
              onDeleteTask={handleDeleteTask}
            />
          )}

          {activeTab === 'calendar' && (
            <CalendarModule
              events={data?.events || data?.calendarEvents || []}
              onAddEvent={handleAddEvent}
              onDeleteEvent={handleDeleteEvent}
            />
          )}

          {activeTab === 'reviews' && (
            <WeeklyReviewModule
              reviews={data?.weeklyReviews || []}
              onAddWeeklyReview={handleAddWeeklyReview}
            />
          )}

          {activeTab === 'analytics' && <AnalyticsModule data={data} />}

          {activeTab === 'ai' && (
            <LifeHubAIModule
              data={data}
              onCommitAIPlan={handleCommitAIPlan}
              onAcceptAISuggestion={handleAcceptAISuggestion}
              onIgnoreAISuggestion={handleIgnoreAISuggestion}
              onNavigateTab={setActiveTab}
              onUpdateUserProfile={handleUpdateUserProfile}
            />
          )}

          {activeTab === 'settings' && (
            <SettingsModule
              data={data}
              theme={theme}
              onSetTheme={setTheme}
              onToggleTheme={handleToggleTheme}
              onUpdateUserProfile={handleUpdateUserProfile}
              onResetData={handleResetData}
              onOpenCustomizer={() => {
                setOnboardingInitialStep('pillars');
                setIsOnboardingOpen(true);
              }}
              onOpenAuthModal={() => {
                setOnboardingInitialStep('auth');
                setIsOnboardingOpen(true);
              }}
              onOpenBackup={() => setIsBackupOpen(true)}
              onOpenLifeScore={() => setIsLifeScoreOpen(true)}
              onOpenTrophyCase={() => setIsTrophyCaseOpen(true)}
            />
          )}

          {activeTab === 'connections' && (
            <ConnectionsModule
              integrations={data?.integrations || {}}
              onSyncGitHub={handleSyncGitHub}
              onSyncGoogleCalendar={handleSyncGoogleCalendar}
            />
          )}
        </main>
      </div>

      {/* Mobile Responsive Navigation Bar */}
      <MobileNav activeTab={activeTab} setActiveTab={setActiveTab} user={data?.user} />

      {/* Floating Action Button (Dynamically adapts to current page) */}
      <FloatingActionButton
        activeTab={activeTab}
        onClick={() => setIsQuickAddOpen(true)}
      />

      {/* Dynamic Multi-User Onboarding & Adaptive Setup Flow */}
      <OnboardingFlow
        isOpen={isOnboardingOpen}
        initialStep={onboardingInitialStep}
        currentUser={data?.user}
        onSwitchUser={(userId) => {
          handleSwitchUser(userId);
          setIsOnboardingOpen(false);
          try {
            localStorage.setItem('lifehub_has_onboarded', 'true');
          } catch (e) {
            console.warn(e);
          }
          playClickSound();
        }}
        onComplete={(newUser, newUserData) => {
          try {
            localStorage.setItem('lifehub_has_onboarded', 'true');
          } catch (e) {
            console.warn(e);
          }
          if (newUser && newUserData) {
            setActiveUser(newUser.id);
            setData(newUserData);
          } else {
            setData(loadLifeHubData(getActiveUserId()));
          }
          setIsOnboardingOpen(false);
          playLevelUpSound();
          triggerCelebrationConfetti('cannons');
        }}
      />

      {/* Page-Specific Quick Add Modal (Strictly Filtered by Active Tab) */}
      <GlobalQuickAdd
        isOpen={isQuickAddOpen}
        onClose={() => setIsQuickAddOpen(false)}
        activeTab={activeTab}
        data={data}
        onAddFocus={handleAddFocus}
        onAddTransaction={handleAddTransaction}
        onAddAccount={handleAddAccount}
        onAddSavingsGoal={handleAddSavingsGoal}
        onAddSideQuest={handleAddSideQuest}
        onAddSubSkill={handleAddSubSkill}
        onAddJobApplication={handleAddJobApplication}
        onAddPortfolioProject={handleAddPortfolioProject}
        onAddDailyHealthLog={handleAddDailyHealthLog}
        onAddWeightLog={handleAddWeightLog}
        onAddGoal={handleAddGoal}
        onAddHabit={handleAddHabit}
        onAddTask={handleAddTask}
        onAddJournalEntry={handleAddJournalEntry}
        onAddCircleFriend={handleAddCircleFriend}
        onAddEvent={handleAddEvent}
        onAddWeeklyReview={handleAddWeeklyReview}
        onUpdateUserProfile={handleUpdateUserProfile}
      />

      {/* Multi-Tenant Authentication & Profile Switcher Modal */}
      <AuthModal
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
        currentUser={data?.user}
        onSwitchUser={handleSwitchUser}
        onUpdateUser={handleUpdateUserProfile}
      />

      {/* Portfolio & Architecture Showcase Modal */}
      <PortfolioShowcaseModal
        isOpen={isPortfolioOpen}
        onClose={() => setIsPortfolioOpen(false)}
      />

      {/* Global Spotlight Command Palette (Cmd + K) */}
      <CommandPaletteModal
        isOpen={isCommandPaletteOpen}
        onClose={() => setIsCommandPaletteOpen(false)}
        data={data}
        activeTab={activeTab}
        onNavigateTab={setActiveTab}
        onOpenQuickAdd={() => setIsQuickAddOpen(true)}
        onToggleTheme={handleToggleTheme}
        theme={theme}
        onOpenLifeScore={() => setIsLifeScoreOpen(true)}
        onOpenTrophyCase={() => setIsTrophyCaseOpen(true)}
        onOpenBackup={() => setIsBackupOpen(true)}
        onOpenAI={() => setActiveTab('ai')}
      />

      {/* Unified Life Score & AI Weekly Debrief Modal */}
      <LifeScoreDebriefModal
        isOpen={isLifeScoreOpen}
        onClose={() => setIsLifeScoreOpen(false)}
        data={data}
      />

      {/* Gamification, Badges & Achievements Trophy Case Modal */}
      <AchievementsTrophyCaseModal
        isOpen={isTrophyCaseOpen}
        onClose={() => setIsTrophyCaseOpen(false)}
        data={data}
      />

      {/* Data Backup, Restore & Google/Apple Calendar Sync Modal */}
      <DataBackupModal
        isOpen={isBackupOpen}
        onClose={() => setIsBackupOpen(false)}
        data={data}
        onRestoreData={(restored) => {
          if (restored) {
            setData(restored);
          }
        }}
      />
    </div>
  );
}

export default App;
