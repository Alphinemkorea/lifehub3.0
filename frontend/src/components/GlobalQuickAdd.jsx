import React, { useState, useEffect } from 'react';
import {
  X,
  Activity,
  Droplets,
  Moon,
  Smile,
  Flame,
  Scale,
  Plus,
  DollarSign,
  Wallet,
  PiggyBank,
  GraduationCap,
  BookOpen,
  Briefcase,
  Layers,
  Target,
  CheckSquare,
  Users,
  Calendar,
  BookMarked,
  Sparkles,
  ClipboardList,
  CheckCircle2,
  Zap,
  Tag,
  Clock,
  MapPin,
  Heart,
  FileText
} from 'lucide-react';

export const GlobalQuickAdd = ({
  isOpen,
  onClose,
  activeTab = 'home',
  data = {},
  onAddFocus,
  onAddTransaction,
  onAddAccount,
  onAddSavingsGoal,
  onAddSideQuest,
  onAddSubSkill,
  onAddJobApplication,
  onAddPortfolioProject,
  onAddDailyHealthLog,
  onAddWeightLog,
  onAddGoal,
  onAddHabit,
  onAddTask,
  onAddJournalEntry,
  onAddCircleFriend,
  onAddEvent,
  onAddWeeklyReview,
  onUpdateUserProfile,
}) => {
  // Normalize activeTab
  const currentTab = (activeTab === 'review' || activeTab === 'reviews') ? 'reviews' : activeTab;

  // Sub-tab selection state inside each page modal
  const [subTab, setSubTab] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  // ----------------------------------------------------
  // HEALTH STATE
  // ----------------------------------------------------
  const [healthWater, setHealthWater] = useState('2.5');
  const [healthSleep, setHealthSleep] = useState('7.5');
  const [healthMood, setHealthMood] = useState('great');
  const [healthWorkoutMin, setHealthWorkoutMin] = useState('30');
  const [healthMealsSummary, setHealthMealsSummary] = useState('');
  const [healthNotes, setHealthNotes] = useState('');

  // Health: Strava / Workout Log
  const [sportType, setSportType] = useState('Run');
  const [workoutName, setWorkoutName] = useState('');
  const [workoutDistance, setWorkoutDistance] = useState('5.0');
  const [workoutDuration, setWorkoutDuration] = useState('30');
  const [workoutHR, setWorkoutHR] = useState('145');
  const [workoutElevation, setWorkoutElevation] = useState('35');
  const [workoutCalories, setWorkoutCalories] = useState('320');
  const [workoutRPE, setWorkoutRPE] = useState('7');
  const [workoutNotes, setWorkoutNotes] = useState('');
  const [rawStravaText, setRawStravaText] = useState('');

  // Health: Weight
  const [weightValue, setWeightValue] = useState(data?.healthProfile?.weightKg ? String(data.healthProfile.weightKg) : '70');
  const [weightNotes, setWeightNotes] = useState('');

  // Health: Habit
  const [healthHabitName, setHealthHabitName] = useState('');
  const [healthHabitFreq, setHealthHabitFreq] = useState('daily');

  // ----------------------------------------------------
  // FINANCE STATE
  // ----------------------------------------------------
  const [transDesc, setTransDesc] = useState('');
  const [transAmount, setTransAmount] = useState('');
  const [transType, setTransType] = useState('expense');
  const [transCategory, setTransCategory] = useState('Food & Dining');
  const [transAccountId, setTransAccountId] = useState('');
  const [transDate, setTransDate] = useState(new Date().toISOString().split('T')[0]);

  // Finance: Account
  const [accName, setAccName] = useState('');
  const [accType, setAccType] = useState('checking');
  const [accBalance, setAccBalance] = useState('');

  // Finance: Goal
  const [savGoalTitle, setSavGoalTitle] = useState('');
  const [savGoalTarget, setSavGoalTarget] = useState('');
  const [savGoalCurrent, setSavGoalCurrent] = useState('0');
  const [savGoalCategory, setSavGoalCategory] = useState('Emergency Fund');
  const [savGoalDeadline, setSavGoalDeadline] = useState('');

  // ----------------------------------------------------
  // EDUCATION STATE
  // ----------------------------------------------------
  const [questTitle, setQuestTitle] = useState('');
  const [questCategory, setQuestCategory] = useState('Software Engineering');
  const [questSkillsList, setQuestSkillsList] = useState('');
  const [selectedQuestId, setSelectedQuestId] = useState('');
  const [subSkillTitle, setSubSkillTitle] = useState('');
  const [studyTopic, setStudyTopic] = useState('');
  const [studyDuration, setStudyDuration] = useState('45');
  const [studyPriority, setStudyPriority] = useState('high');

  // ----------------------------------------------------
  // CAREER STATE
  // ----------------------------------------------------
  const [jobCompany, setJobCompany] = useState('');
  const [jobRole, setJobRole] = useState('');
  const [jobLocation, setJobLocation] = useState('Remote');
  const [jobSalary, setJobSalary] = useState('');
  const [jobStatus, setJobStatus] = useState('applied');
  const [jobUrl, setJobUrl] = useState('');
  const [jobNotes, setJobNotes] = useState('');

  const [projTitle, setProjTitle] = useState('');
  const [projDesc, setProjDesc] = useState('');
  const [projTech, setProjTech] = useState('');
  const [projLive, setProjLive] = useState('');
  const [projGithub, setProjGithub] = useState('');
  const [projFeatured, setProjFeatured] = useState(false);

  // ----------------------------------------------------
  // GOALS, HABITS & TASKS STATE
  // ----------------------------------------------------
  const [goalTitle, setGoalTitle] = useState('');
  const [goalArea, setGoalArea] = useState('education');
  const [goalDeadline, setGoalDeadline] = useState('');
  const [goalMetric, setGoalMetric] = useState('');

  const [habitTitle, setHabitTitle] = useState('');
  const [habitArea, setHabitArea] = useState('health');
  const [habitFrequency, setHabitFrequency] = useState('daily');
  const [habitStreakTarget, setHabitStreakTarget] = useState('30');

  const [taskTitle, setTaskTitle] = useState('');
  const [taskPriority, setTaskPriority] = useState('medium');
  const [taskArea, setTaskArea] = useState('education');
  const [taskDueDate, setTaskDueDate] = useState('');

  // ----------------------------------------------------
  // SOCIAL & JOURNAL STATE
  // ----------------------------------------------------
  const [journalTitle, setJournalTitle] = useState('');
  const [journalContent, setJournalContent] = useState('');
  const [journalMood, setJournalMood] = useState('reflective');
  const [journalTags, setJournalTags] = useState('');

  const [friendName, setFriendName] = useState('');
  const [friendRelation, setFriendRelation] = useState('Friend');
  const [friendFreq, setFriendFreq] = useState('weekly');
  const [friendNotes, setFriendNotes] = useState('');

  // ----------------------------------------------------
  // CALENDAR STATE
  // ----------------------------------------------------
  const [eventTitle, setEventTitle] = useState('');
  const [eventDate, setEventDate] = useState(new Date().toISOString().split('T')[0]);
  const [eventTime, setEventTime] = useState('10:00 AM');
  const [eventEndTime, setEventEndTime] = useState('11:00 AM');
  const [eventArea, setEventArea] = useState('education');
  const [eventLocation, setEventLocation] = useState('');

  // ----------------------------------------------------
  // WEEKLY REVIEW STATE
  // ----------------------------------------------------
  const [reviewWeek, setReviewWeek] = useState(() => {
    const today = new Date();
    return `Week of ${today.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}`;
  });
  const [reviewWins, setReviewWins] = useState('');
  const [reviewBlockers, setReviewBlockers] = useState('');
  const [reviewPriorities, setReviewPriorities] = useState('');
  const [reviewScore, setReviewScore] = useState('8');

  // ----------------------------------------------------
  // HOME DAILY CAPTURE STATE
  // ----------------------------------------------------
  const [homeFocusText, setHomeFocusText] = useState('');
  const [homeFocusArea, setHomeFocusArea] = useState('education');
  const [homeNoteText, setHomeNoteText] = useState('');
  const [homeSaveToJournal, setHomeSaveToJournal] = useState(false);

  // Set default subTab when modal opens or activeTab changes
  useEffect(() => {
    if (!isOpen) return;
    setSuccessMessage('');
    switch (currentTab) {
      case 'health':
        setSubTab('wellness');
        break;
      case 'finance':
        setSubTab('transaction');
        break;
      case 'education':
        setSubTab('quest');
        break;
      case 'career':
        setSubTab('job');
        break;
      case 'goals':
        setSubTab('goal');
        break;
      case 'social':
        setSubTab('journal');
        break;
      case 'calendar':
        setSubTab('event');
        break;
      case 'reviews':
        setSubTab('review');
        break;
      case 'connections':
        setSubTab('workout');
        break;
      case 'home':
      default:
        setSubTab('focus');
        break;
    }
  }, [isOpen, currentTab]);

  if (!isOpen) return null;

  const showToast = (msg) => {
    setSuccessMessage(msg);
    setTimeout(() => {
      setSuccessMessage('');
      onClose();
    }, 900);
  };

  // ----------------------------------------------------
  // SUBMISSION HANDLERS
  // ----------------------------------------------------

  // HEALTH: Wellness
  const handleHealthWellnessSubmit = (e) => {
    e.preventDefault();
    if (onAddDailyHealthLog) {
      onAddDailyHealthLog({
        date: new Date().toISOString().split('T')[0],
        waterLiters: Number(healthWater) || 2.5,
        sleepHours: Number(healthSleep) || 7.5,
        workoutMinutes: Number(healthWorkoutMin) || 30,
        mood: healthMood,
        mealsSummary: healthMealsSummary.trim(),
        notes: healthNotes.trim(),
      });
    }
    showToast('Daily health & wellness log recorded!');
  };

  // HEALTH: Workout
  const handleHealthWorkoutSubmit = async (e) => {
    e.preventDefault();
    const actName = workoutName.trim() || `${sportType} Session`;
    const distKm = Number(workoutDistance) || 0;
    const durMin = Number(workoutDuration) || 30;

    // Send to backend manual Strava endpoint
    try {
      await fetch('/api/strava/activities/manual', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: actName,
          type: sportType,
          distanceKm: distKm,
          durationMinutes: durMin,
          heartrate: Number(workoutHR) || 145,
          elevationGain: Number(workoutElevation) || 0,
          calories: Number(workoutCalories) || Math.round(durMin * 9.5),
          perceivedExertion: Number(workoutRPE) || 7,
          notes: workoutNotes.trim(),
        }),
      });
    } catch (err) {
      console.warn('Manual workout backend sync warning:', err);
    }

    // Also update daily workout minutes in health log if handler exists
    if (onAddDailyHealthLog) {
      onAddDailyHealthLog({
        date: new Date().toISOString().split('T')[0],
        workoutMinutes: durMin,
        notes: `Logged ${sportType}: ${actName} (${distKm} km, ${durMin} min)`,
      });
    }

    showToast(`Workout "${actName}" saved to Health records!`);
  };

  // HEALTH: Weight
  const handleHealthWeightSubmit = (e) => {
    e.preventDefault();
    if (onAddWeightLog && weightValue) {
      onAddWeightLog(Number(weightValue));
    }
    showToast(`Logged body weight: ${weightValue} kg`);
  };

  // HEALTH: Habit
  const handleHealthHabitSubmit = (e) => {
    e.preventDefault();
    if (!healthHabitName.trim()) return;
    if (onAddHabit) {
      onAddHabit({
        title: healthHabitName.trim(),
        area: 'health',
        frequency: healthHabitFreq,
      });
    }
    setHealthHabitName('');
    showToast(`Added health habit: "${healthHabitName}"`);
  };

  // Parse Strava Text Paste
  const handleParseStravaText = () => {
    if (!rawStravaText.trim()) return;
    const text = rawStravaText;
    
    // Extract distance (e.g. 5.24 km or 10.5 mi)
    const distMatch = text.match(/([\d.]+)\s*(?:km|k|mi|miles)/i);
    if (distMatch) setWorkoutDistance(distMatch[1]);

    // Extract time (e.g. 28:45 or 45 min)
    const timeMatch = text.match(/(\d+):(\d+)(?::(\d+))?/);
    if (timeMatch) {
      const minutes = timeMatch[3] 
        ? Number(timeMatch[1]) * 60 + Number(timeMatch[2]) 
        : Number(timeMatch[1]);
      setWorkoutDuration(String(minutes));
    } else {
      const minsMatch = text.match(/(\d+)\s*(?:min|mins|minutes)/i);
      if (minsMatch) setWorkoutDuration(minsMatch[1]);
    }

    // Extract HR
    const hrMatch = text.match(/(\d+)\s*(?:bpm|hr|heart rate)/i);
    if (hrMatch) setWorkoutHR(hrMatch[1]);

    // Extract Elevation
    const elevMatch = text.match(/(\d+)\s*(?:m|ft|elevation|elev)/i);
    if (elevMatch) setWorkoutElevation(elevMatch[1]);

    // Extract Calories
    const calMatch = text.match(/(\d+)\s*(?:cal|calories|kcal)/i);
    if (calMatch) setWorkoutCalories(calMatch[1]);

    // Sport detect
    if (/ride|cycling|bike/i.test(text)) setSportType('Ride');
    else if (/swim/i.test(text)) setSportType('Swim');
    else if (/walk/i.test(text)) setSportType('Walk');
    else if (/hike/i.test(text)) setSportType('Hike');
    else if (/squat|weight|gym|lift|strength/i.test(text)) setSportType('WeightTraining');
    else if (/run/i.test(text)) setSportType('Run');

    setRawStravaText('');
  };

  // FINANCE: Transaction
  const handleFinanceTransSubmit = (e) => {
    e.preventDefault();
    if (!transDesc.trim() || !transAmount) return;
    if (onAddTransaction) {
      onAddTransaction({
        description: transDesc.trim(),
        amount: Number(transAmount),
        type: transType,
        category: transCategory,
        accountId: transAccountId || undefined,
        date: transDate,
      });
    }
    showToast(`Logged ${transType}: $${transAmount}`);
  };

  // FINANCE: Account
  const handleFinanceAccountSubmit = (e) => {
    e.preventDefault();
    if (!accName.trim()) return;
    if (onAddAccount) {
      onAddAccount({
        name: accName.trim(),
        type: accType,
        balance: Number(accBalance) || 0,
      });
    }
    showToast(`Added financial account "${accName}"`);
  };

  // FINANCE: Goal
  const handleFinanceGoalSubmit = (e) => {
    e.preventDefault();
    if (!savGoalTitle.trim() || !savGoalTarget) return;
    if (onAddSavingsGoal) {
      onAddSavingsGoal({
        title: savGoalTitle.trim(),
        targetAmount: Number(savGoalTarget),
        currentAmount: Number(savGoalCurrent) || 0,
        category: savGoalCategory,
        deadline: savGoalDeadline || undefined,
      });
    }
    showToast(`Added savings goal: "${savGoalTitle}"`);
  };

  // EDUCATION: Quest
  const handleEducationQuestSubmit = (e) => {
    e.preventDefault();
    if (!questTitle.trim()) return;
    if (onAddSideQuest) {
      onAddSideQuest(questTitle.trim());
    }
    showToast(`Created learning quest "${questTitle}"`);
  };

  // EDUCATION: SubSkill
  const handleEducationSkillSubmit = (e) => {
    e.preventDefault();
    if (!subSkillTitle.trim() || !selectedQuestId) return;
    if (onAddSubSkill) {
      onAddSubSkill(selectedQuestId, subSkillTitle.trim());
    }
    showToast(`Added skill milestone to quest!`);
  };

  // EDUCATION: Study Block
  const handleEducationStudySubmit = (e) => {
    e.preventDefault();
    if (!studyTopic.trim()) return;
    if (onAddFocus) {
      onAddFocus(`Study: ${studyTopic.trim()} (${studyDuration}m)`, 'education');
    }
    showToast(`Added study focus: "${studyTopic}"`);
  };

  // CAREER: Job Application
  const handleCareerJobSubmit = (e) => {
    e.preventDefault();
    if (!jobCompany.trim() || !jobRole.trim()) return;
    if (onAddJobApplication) {
      onAddJobApplication({
        company: jobCompany.trim(),
        role: jobRole.trim(),
        location: jobLocation,
        salaryRange: jobSalary.trim() || undefined,
        status: jobStatus,
        jobUrl: jobUrl.trim() || undefined,
        notes: jobNotes.trim() || undefined,
        applicationDate: new Date().toISOString().split('T')[0],
      });
    }
    showToast(`Logged application at ${jobCompany}!`);
  };

  // CAREER: Portfolio Project
  const handleCareerProjectSubmit = (e) => {
    e.preventDefault();
    if (!projTitle.trim()) return;
    if (onAddPortfolioProject) {
      onAddPortfolioProject({
        title: projTitle.trim(),
        description: projDesc.trim(),
        techStack: projTech.split(',').map((t) => t.trim()).filter(Boolean),
        liveUrl: projLive.trim() || undefined,
        githubUrl: projGithub.trim() || undefined,
        featured: projFeatured,
      });
    }
    showToast(`Added portfolio project "${projTitle}"`);
  };

  // GOALS: Milestone Goal
  const handleGoalsGoalSubmit = (e) => {
    e.preventDefault();
    if (!goalTitle.trim()) return;
    if (onAddGoal) {
      onAddGoal({
        title: goalTitle.trim(),
        area: goalArea,
        deadline: goalDeadline || undefined,
        metric: goalMetric.trim() || undefined,
        progressPercent: 0,
      });
    }
    showToast(`Added milestone goal: "${goalTitle}"`);
  };

  // GOALS: Habit
  const handleGoalsHabitSubmit = (e) => {
    e.preventDefault();
    if (!habitTitle.trim()) return;
    if (onAddHabit) {
      onAddHabit({
        title: habitTitle.trim(),
        area: habitArea,
        frequency: habitFrequency,
      });
    }
    showToast(`Added habit: "${habitTitle}"`);
  };

  // GOALS: Task
  const handleGoalsTaskSubmit = (e) => {
    e.preventDefault();
    if (!taskTitle.trim()) return;
    if (onAddTask) {
      onAddTask({
        title: taskTitle.trim(),
        priority: taskPriority,
        area: taskArea,
        dueDate: taskDueDate || undefined,
      });
    }
    showToast(`Added task: "${taskTitle}"`);
  };

  // SOCIAL: Journal
  const handleSocialJournalSubmit = (e) => {
    e.preventDefault();
    if (!journalContent.trim()) return;
    if (onAddJournalEntry) {
      onAddJournalEntry({
        date: new Date().toISOString().split('T')[0],
        title: journalTitle.trim() || 'Daily Reflection',
        content: journalContent.trim(),
        mood: journalMood,
        tags: journalTags.split(',').map((t) => t.trim()).filter(Boolean),
      });
    }
    showToast('Saved reflection to journal!');
  };

  // SOCIAL: Friend
  const handleSocialFriendSubmit = (e) => {
    e.preventDefault();
    if (!friendName.trim()) return;
    if (onAddCircleFriend) {
      onAddCircleFriend({
        name: friendName.trim(),
        relationship: friendRelation,
        reachoutFrequency: friendFreq,
        notes: friendNotes.trim() || undefined,
        lastContacted: new Date().toISOString().split('T')[0],
      });
    }
    showToast(`Added ${friendName} to Close Circle!`);
  };

  // CALENDAR: Event
  const handleCalendarEventSubmit = (e) => {
    e.preventDefault();
    if (!eventTitle.trim()) return;
    if (onAddEvent) {
      onAddEvent({
        title: eventTitle.trim(),
        date: eventDate,
        time: eventTime,
        endTime: eventEndTime || undefined,
        area: eventArea,
        location: eventLocation.trim() || undefined,
      });
    }
    showToast(`Scheduled event: "${eventTitle}"`);
  };

  // REVIEWS: Weekly Review
  const handleReviewsReviewSubmit = (e) => {
    e.preventDefault();
    if (onAddWeeklyReview) {
      onAddWeeklyReview({
        weekLabel: reviewWeek,
        wins: reviewWins.trim() || 'Consistent progress across life pillars.',
        challenges: reviewBlockers.trim() || 'Time management optimizations.',
        priorities: reviewPriorities.trim() || 'Execute on core high-value tasks.',
        alignmentScore: Number(reviewScore) || 8,
        date: new Date().toISOString().split('T')[0],
      });
    }
    showToast('Weekly Life Review logged!');
  };

  // HOME: Focus & Notes
  const handleHomeFocusSubmit = (e) => {
    e.preventDefault();
    if (!homeFocusText.trim()) return;
    if (onAddFocus) {
      onAddFocus(homeFocusText.trim(), homeFocusArea);
    }
    showToast(`Added to today's focus priorities!`);
  };

  const handleHomeNoteSubmit = (e) => {
    e.preventDefault();
    if (!homeNoteText.trim()) return;
    if (homeSaveToJournal && onAddJournalEntry) {
      onAddJournalEntry({
        date: new Date().toISOString().split('T')[0],
        title: 'Quick Daily Thought',
        content: homeNoteText.trim(),
        mood: 'reflective',
        tags: ['quick-capture'],
      });
    } else if (onAddFocus) {
      onAddFocus(`Note: ${homeNoteText.trim()}`, 'education');
    }
    showToast('Saved quick thought!');
  };

  // ----------------------------------------------------
  // DOMAIN HEADER METADATA
  // ----------------------------------------------------
  const getDomainMeta = () => {
    switch (currentTab) {
      case 'health':
        return {
          title: 'Health & Fitness Quick Log',
          subtitle: 'Strictly logging Health pillar • Workouts, Hydration, Sleep & Weight',
          icon: Activity,
          color: 'text-emerald-700 bg-emerald-50 border-emerald-200',
          accentBtn: 'bg-emerald-600 hover:bg-emerald-700 text-white',
          domainBadge: 'Health Domain Only',
        };
      case 'finance':
        return {
          title: 'Finance & Money Entry',
          subtitle: 'Strictly logging Finance pillar • Transactions, Accounts & Savings Goals',
          icon: Wallet,
          color: 'text-emerald-800 bg-emerald-50 border-emerald-200',
          accentBtn: 'bg-emerald-700 hover:bg-emerald-800 text-white',
          domainBadge: 'Finance Domain Only',
        };
      case 'education':
        return {
          title: 'Education & Learning Quests',
          subtitle: 'Strictly logging Education pillar • Courses, Skills & Study Blocks',
          icon: GraduationCap,
          color: 'text-indigo-700 bg-indigo-50 border-indigo-200',
          accentBtn: 'bg-indigo-600 hover:bg-indigo-700 text-white',
          domainBadge: 'Education Domain Only',
        };
      case 'career':
        return {
          title: 'Career & Professional Hub',
          subtitle: 'Strictly logging Career pillar • Job Applications & Portfolio Projects',
          icon: Briefcase,
          color: 'text-purple-700 bg-purple-50 border-purple-200',
          accentBtn: 'bg-purple-600 hover:bg-purple-700 text-white',
          domainBadge: 'Career Domain Only',
        };
      case 'goals':
        return {
          title: 'Goals, Habits & Tasks Log',
          subtitle: 'Strictly logging Productivity • Milestones, Daily Habits & To-Dos',
          icon: Target,
          color: 'text-amber-700 bg-amber-50 border-amber-200',
          accentBtn: 'bg-amber-600 hover:bg-amber-700 text-white',
          domainBadge: 'Goals & Habits Only',
        };
      case 'social':
        return {
          title: 'Social & Journal Memories',
          subtitle: 'Strictly logging Social pillar • Reflections, Memories & Close Friends',
          icon: Users,
          color: 'text-rose-700 bg-rose-50 border-rose-200',
          accentBtn: 'bg-rose-600 hover:bg-rose-700 text-white',
          domainBadge: 'Social & Journal Only',
        };
      case 'calendar':
        return {
          title: 'Calendar Event Scheduler',
          subtitle: 'Strictly scheduling for Calendar • Events, Meetings & Study Sessions',
          icon: Calendar,
          color: 'text-blue-700 bg-blue-50 border-blue-200',
          accentBtn: 'bg-blue-600 hover:bg-blue-700 text-white',
          domainBadge: 'Calendar Only',
        };
      case 'reviews':
        return {
          title: 'Weekly Life Review Entry',
          subtitle: 'Strictly logging Review pillar • Wins, Obstacles & Life Alignment Score',
          icon: BookMarked,
          color: 'text-teal-700 bg-teal-50 border-teal-200',
          accentBtn: 'bg-teal-600 hover:bg-teal-700 text-white',
          domainBadge: 'Review Only',
        };
      case 'connections':
        return {
          title: 'Integrations & Storage',
          subtitle: 'Sync GitHub Commits, Google Calendar & Local Data',
          icon: Zap,
          color: 'text-indigo-700 bg-indigo-50 border-indigo-200',
          accentBtn: 'bg-indigo-600 hover:bg-indigo-700 text-white',
          domainBadge: 'Sync & Integrations',
        };
      case 'home':
      default:
        return {
          title: 'Home Daily Quick Capture',
          subtitle: 'Strictly logging for Today • Priority Focus, Quick Note & Check-in',
          icon: Sparkles,
          color: 'text-slate-800 bg-slate-100 border-slate-200',
          accentBtn: 'bg-slate-900 hover:bg-slate-800 text-white',
          domainBadge: 'Home Daily Only',
        };
    }
  };

  const meta = getDomainMeta();
  const HeaderIcon = meta.icon;

  const safeAccounts = data?.accounts || [];
  const safeQuests = data?.sideQuests || [];

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/65 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 overflow-y-auto">
      <div className="bg-white dark:bg-slate-900 rounded-3xl max-w-xl w-full p-5 sm:p-6 shadow-2xl space-y-4 my-auto animate-in fade-in zoom-in duration-200 border border-slate-100 dark:border-slate-800 text-slate-900 dark:text-slate-100">
        {/* Modal Top Header */}
        <div className="flex items-start justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-3">
            <div className={`w-10 h-10 rounded-2xl flex items-center justify-center border font-bold ${meta.color}`}>
              <HeaderIcon className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-bold text-slate-900 dark:text-slate-100 text-base sm:text-lg">{meta.title}</h3>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
                  {meta.domainBadge}
                </span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{meta.subtitle}</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 transition-colors"
            aria-label="Close dialog"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Success Alert Banner if saved */}
        {successMessage && (
          <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl text-xs font-bold flex items-center gap-2 animate-in fade-in">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            <span>{successMessage}</span>
          </div>
        )}

        {/* ========================================================================= */}
        {/* DOMAIN 1: HEALTH ONLY */}
        {/* ========================================================================= */}
        {currentTab === 'health' && (
          <div className="space-y-4">
            {/* Health Domain Sub-Tabs */}
            <div className="grid grid-cols-4 gap-1 bg-emerald-50/70 p-1 rounded-2xl text-xs font-semibold border border-emerald-100">
              <button
                type="button"
                onClick={() => setSubTab('wellness')}
                className={`py-2 rounded-xl transition-all flex items-center justify-center gap-1 ${
                  subTab === 'wellness' ? 'bg-white text-emerald-900 shadow-xs font-bold' : 'text-emerald-700'
                }`}
              >
                <Droplets className="w-3.5 h-3.5" />
                <span className="truncate">Wellness</span>
              </button>
              <button
                type="button"
                onClick={() => setSubTab('workout')}
                className={`py-2 rounded-xl transition-all flex items-center justify-center gap-1 ${
                  subTab === 'workout' ? 'bg-white text-emerald-900 shadow-xs font-bold' : 'text-emerald-700'
                }`}
              >
                <Flame className="w-3.5 h-3.5" />
                <span className="truncate">Workout</span>
              </button>
              <button
                type="button"
                onClick={() => setSubTab('weight')}
                className={`py-2 rounded-xl transition-all flex items-center justify-center gap-1 ${
                  subTab === 'weight' ? 'bg-white text-emerald-900 shadow-xs font-bold' : 'text-emerald-700'
                }`}
              >
                <Scale className="w-3.5 h-3.5" />
                <span className="truncate">Weight</span>
              </button>
              <button
                type="button"
                onClick={() => setSubTab('habit')}
                className={`py-2 rounded-xl transition-all flex items-center justify-center gap-1 ${
                  subTab === 'habit' ? 'bg-white text-emerald-900 shadow-xs font-bold' : 'text-emerald-700'
                }`}
              >
                <Heart className="w-3.5 h-3.5" />
                <span className="truncate">Habit</span>
              </button>
            </div>

            {/* Health: Daily Wellness Form */}
            {subTab === 'wellness' && (
              <form onSubmit={handleHealthWellnessSubmit} className="space-y-3 text-xs sm:text-sm">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-slate-700 font-semibold mb-1 flex items-center gap-1.5">
                      <Droplets className="w-3.5 h-3.5 text-blue-500" />
                      <span>Water Intake (Liters)</span>
                    </label>
                    <input
                      type="number"
                      step="0.1"
                      min="0"
                      max="10"
                      required
                      value={healthWater}
                      onChange={(e) => setHealthWater(e.target.value)}
                      className="w-full px-3 py-2 border rounded-xl bg-slate-50 focus:bg-white text-slate-800"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-700 font-semibold mb-1 flex items-center gap-1.5">
                      <Moon className="w-3.5 h-3.5 text-indigo-500" />
                      <span>Sleep Duration (Hours)</span>
                    </label>
                    <input
                      type="number"
                      step="0.1"
                      min="0"
                      max="24"
                      required
                      value={healthSleep}
                      onChange={(e) => setHealthSleep(e.target.value)}
                      className="w-full px-3 py-2 border rounded-xl bg-slate-50 focus:bg-white text-slate-800"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-slate-700 font-semibold mb-1 flex items-center gap-1.5">
                      <Smile className="w-3.5 h-3.5 text-amber-500" />
                      <span>Mood / Energy</span>
                    </label>
                    <select
                      value={healthMood}
                      onChange={(e) => setHealthMood(e.target.value)}
                      className="w-full px-3 py-2 border rounded-xl bg-slate-50 focus:bg-white text-slate-800"
                    >
                      <option value="great">⚡ Great / Peak Focus</option>
                      <option value="good">😊 Good / Balanced</option>
                      <option value="okay">😐 Okay / Neutral</option>
                      <option value="tired">🥱 Tired / Low Energy</option>
                      <option value="stressed">😰 Stressed / Overwhelmed</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-slate-700 font-semibold mb-1 flex items-center gap-1.5">
                      <Flame className="w-3.5 h-3.5 text-orange-500" />
                      <span>Workout (Minutes)</span>
                    </label>
                    <input
                      type="number"
                      min="0"
                      value={healthWorkoutMin}
                      onChange={(e) => setHealthWorkoutMin(e.target.value)}
                      className="w-full px-3 py-2 border rounded-xl bg-slate-50 focus:bg-white text-slate-800"
                      placeholder="e.g. 45"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Meals & Nutrition Summary (Optional)</label>
                  <input
                    type="text"
                    placeholder="e.g. Oats & blueberries, grilled chicken bowl, 2L green tea"
                    value={healthMealsSummary}
                    onChange={(e) => setHealthMealsSummary(e.target.value)}
                    className="w-full px-3 py-2 border rounded-xl bg-slate-50 focus:bg-white text-slate-800"
                  />
                </div>

                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Health & Recovery Notes</label>
                  <textarea
                    rows={2}
                    placeholder="How did your body and energy feel today?"
                    value={healthNotes}
                    onChange={(e) => setHealthNotes(e.target.value)}
                    className="w-full px-3 py-2 border rounded-xl bg-slate-50 focus:bg-white text-slate-800"
                  />
                </div>

                <div className="flex justify-end gap-2 pt-2 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={onClose}
                    className="px-4 py-2 border rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-50"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold shadow-sm"
                  >
                    Save Health Log
                  </button>
                </div>
              </form>
            )}

            {/* Health: Manual Workout Log */}
            {subTab === 'workout' && (
              <form onSubmit={handleHealthWorkoutSubmit} className="space-y-3 text-xs sm:text-sm">
                {/* Quick Workout Text Paste */}
                <div className="p-3 bg-rose-50/60 rounded-xl border border-rose-200/80 space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-rose-950 text-xs flex items-center gap-1.5">
                      <Zap className="w-3.5 h-3.5 text-rose-600" />
                      <span>Quick-Paste Workout Summary (Optional)</span>
                    </span>
                    {rawStravaText && (
                      <button
                        type="button"
                        onClick={handleParseStravaText}
                        className="px-2 py-0.5 bg-rose-600 text-white rounded-md text-[10px] font-bold"
                      >
                        Auto-Extract
                      </button>
                    )}
                  </div>
                  <input
                    type="text"
                    placeholder="Paste activity text (e.g. 'Morning Run 5.2 km 28:15 152 bpm' or leave blank to fill below)"
                    value={rawStravaText}
                    onChange={(e) => setRawStravaText(e.target.value)}
                    className="w-full px-2.5 py-1.5 border rounded-lg bg-white text-xs"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-slate-700 font-semibold mb-1">Sport Type</label>
                    <select
                      value={sportType}
                      onChange={(e) => setSportType(e.target.value)}
                      className="w-full px-3 py-2 border rounded-xl bg-slate-50 focus:bg-white text-slate-800"
                    >
                      <option value="Run">🏃 Outdoor / Treadmill Run</option>
                      <option value="Ride">🚴 Cycling / Road Bike</option>
                      <option value="Walk">🚶 Brisk Walk</option>
                      <option value="Hike">🥾 Trail Hike</option>
                      <option value="Swim">🏊 Lap Swimming</option>
                      <option value="WeightTraining">🏋️ Gym / Strength Training</option>
                      <option value="HIIT">⚡ HIIT / Interval Circuit</option>
                      <option value="Yoga">🧘 Yoga & Mobility</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-slate-700 font-semibold mb-1">Workout Title</label>
                    <input
                      type="text"
                      placeholder="e.g. Morning 5K Pace Run"
                      value={workoutName}
                      onChange={(e) => setWorkoutName(e.target.value)}
                      className="w-full px-3 py-2 border rounded-xl bg-slate-50 focus:bg-white text-slate-800"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2 sm:gap-3">
                  <div>
                    <label className="block text-slate-700 font-semibold mb-1">Distance (km)</label>
                    <input
                      type="number"
                      step="0.01"
                      value={workoutDistance}
                      onChange={(e) => setWorkoutDistance(e.target.value)}
                      className="w-full px-3 py-2 border rounded-xl bg-slate-50 text-slate-800"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-700 font-semibold mb-1">Duration (min)</label>
                    <input
                      type="number"
                      required
                      value={workoutDuration}
                      onChange={(e) => setWorkoutDuration(e.target.value)}
                      className="w-full px-3 py-2 border rounded-xl bg-slate-50 text-slate-800"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-700 font-semibold mb-1">Heart Rate (bpm)</label>
                    <input
                      type="number"
                      value={workoutHR}
                      onChange={(e) => setWorkoutHR(e.target.value)}
                      className="w-full px-3 py-2 border rounded-xl bg-slate-50 text-slate-800"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-slate-700 font-semibold mb-1">Elevation Gain (m)</label>
                    <input
                      type="number"
                      value={workoutElevation}
                      onChange={(e) => setWorkoutElevation(e.target.value)}
                      className="w-full px-3 py-2 border rounded-xl bg-slate-50 text-slate-800"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-700 font-semibold mb-1">Perceived Exertion (1-10)</label>
                    <select
                      value={workoutRPE}
                      onChange={(e) => setWorkoutRPE(e.target.value)}
                      className="w-full px-3 py-2 border rounded-xl bg-slate-50 text-slate-800"
                    >
                      <option value="3">3 - Light Recovery</option>
                      <option value="5">5 - Moderate Aerobic</option>
                      <option value="7">7 - Hard Tempo</option>
                      <option value="9">9 - Very Heavy / Race Pace</option>
                      <option value="10">10 - Maximum All-Out</option>
                    </select>
                  </div>
                </div>

                <div className="flex justify-end gap-2 pt-2 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={onClose}
                    className="px-4 py-2 border rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-50"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 bg-[#fc4c02] hover:bg-[#e34402] text-white rounded-xl text-xs font-bold shadow-sm flex items-center gap-1.5"
                  >
                    <Flame className="w-3.5 h-3.5" />
                    <span>Save Workout</span>
                  </button>
                </div>
              </form>
            )}

            {/* Health: Weight Form */}
            {subTab === 'weight' && (
              <form onSubmit={handleHealthWeightSubmit} className="space-y-3 text-xs sm:text-sm">
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Current Body Weight (kg)</label>
                  <input
                    type="number"
                    step="0.1"
                    required
                    autoFocus
                    placeholder="70.5"
                    value={weightValue}
                    onChange={(e) => setWeightValue(e.target.value)}
                    className="w-full px-3.5 py-2.5 border rounded-xl bg-slate-50 focus:bg-white text-base font-bold text-slate-900"
                  />
                </div>
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Notes / Weigh-in Context (Optional)</label>
                  <input
                    type="text"
                    placeholder="e.g. Morning fasted weigh-in, post-run"
                    value={weightNotes}
                    onChange={(e) => setWeightNotes(e.target.value)}
                    className="w-full px-3 py-2 border rounded-xl bg-slate-50 focus:bg-white text-slate-800"
                  />
                </div>
                <div className="flex justify-end gap-2 pt-2 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={onClose}
                    className="px-4 py-2 border rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-50"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold"
                  >
                    Log Weight
                  </button>
                </div>
              </form>
            )}

            {/* Health: Habit Form */}
            {subTab === 'habit' && (
              <form onSubmit={handleHealthHabitSubmit} className="space-y-3 text-xs sm:text-sm">
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Health Habit Name</label>
                  <input
                    type="text"
                    required
                    autoFocus
                    placeholder="e.g. Drink 3L Water, 10k Steps, Morning Stretch, No Sugar After 8pm"
                    value={healthHabitName}
                    onChange={(e) => setHealthHabitName(e.target.value)}
                    className="w-full px-3.5 py-2 border rounded-xl bg-slate-50 focus:bg-white text-slate-800"
                  />
                </div>
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Target Frequency</label>
                  <select
                    value={healthHabitFreq}
                    onChange={(e) => setHealthHabitFreq(e.target.value)}
                    className="w-full px-3 py-2 border rounded-xl bg-slate-50 text-slate-800"
                  >
                    <option value="daily">Every Single Day</option>
                    <option value="weekdays">Monday - Friday (Weekdays)</option>
                    <option value="3x_week">3 Times a Week</option>
                  </select>
                </div>
                <div className="flex justify-end gap-2 pt-2 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={onClose}
                    className="px-4 py-2 border rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-50"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold"
                  >
                    Add Health Habit
                  </button>
                </div>
              </form>
            )}
          </div>
        )}

        {/* ========================================================================= */}
        {/* DOMAIN 2: FINANCE ONLY */}
        {/* ========================================================================= */}
        {currentTab === 'finance' && (
          <div className="space-y-4">
            {/* Finance Sub-Tabs */}
            <div className="grid grid-cols-3 gap-1 bg-emerald-50/70 p-1 rounded-2xl text-xs font-semibold border border-emerald-100">
              <button
                type="button"
                onClick={() => setSubTab('transaction')}
                className={`py-2 rounded-xl transition-all flex items-center justify-center gap-1 ${
                  subTab === 'transaction' ? 'bg-white text-emerald-900 shadow-xs font-bold' : 'text-emerald-700'
                }`}
              >
                <DollarSign className="w-3.5 h-3.5" />
                <span>Transaction</span>
              </button>
              <button
                type="button"
                onClick={() => setSubTab('account')}
                className={`py-2 rounded-xl transition-all flex items-center justify-center gap-1 ${
                  subTab === 'account' ? 'bg-white text-emerald-900 shadow-xs font-bold' : 'text-emerald-700'
                }`}
              >
                <Wallet className="w-3.5 h-3.5" />
                <span>Account</span>
              </button>
              <button
                type="button"
                onClick={() => setSubTab('goal')}
                className={`py-2 rounded-xl transition-all flex items-center justify-center gap-1 ${
                  subTab === 'goal' ? 'bg-white text-emerald-900 shadow-xs font-bold' : 'text-emerald-700'
                }`}
              >
                <PiggyBank className="w-3.5 h-3.5" />
                <span>Savings Goal</span>
              </button>
            </div>

            {/* Finance: Transaction Form */}
            {subTab === 'transaction' && (
              <form onSubmit={handleFinanceTransSubmit} className="space-y-3 text-xs sm:text-sm">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-slate-700 font-semibold mb-1">Transaction Type</label>
                    <select
                      value={transType}
                      onChange={(e) => setTransType(e.target.value)}
                      className="w-full px-3 py-2 border rounded-xl bg-slate-50 font-bold"
                    >
                      <option value="expense">🔴 Expense (Outflow)</option>
                      <option value="income">🟢 Income (Inflow)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-slate-700 font-semibold mb-1">Amount ($)</label>
                    <input
                      type="number"
                      step="0.01"
                      required
                      placeholder="45.00"
                      value={transAmount}
                      onChange={(e) => setTransAmount(e.target.value)}
                      className="w-full px-3.5 py-2 border rounded-xl bg-slate-50 focus:bg-white font-bold text-slate-900"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Description</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Groceries at Trader Joe's, AWS Cloud hosting"
                    value={transDesc}
                    onChange={(e) => setTransDesc(e.target.value)}
                    className="w-full px-3.5 py-2 border rounded-xl bg-slate-50 focus:bg-white text-slate-800"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-slate-700 font-semibold mb-1">Category</label>
                    <select
                      value={transCategory}
                      onChange={(e) => setTransCategory(e.target.value)}
                      className="w-full px-3 py-2 border rounded-xl bg-slate-50 text-slate-800"
                    >
                      <option value="Food & Dining">Food & Dining</option>
                      <option value="Housing & Rent">Housing & Rent</option>
                      <option value="Transportation">Transportation</option>
                      <option value="Subscriptions & Tech">Subscriptions & Tech</option>
                      <option value="Health & Fitness">Health & Fitness</option>
                      <option value="Education & Books">Education & Books</option>
                      <option value="Entertainment">Entertainment</option>
                      <option value="Salary & Wages">Salary & Wages</option>
                      <option value="Freelance & Consulting">Freelance & Consulting</option>
                      <option value="Investment / Dividend">Investment / Dividend</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-slate-700 font-semibold mb-1">Account (Optional)</label>
                    <select
                      value={transAccountId}
                      onChange={(e) => setTransAccountId(e.target.value)}
                      className="w-full px-3 py-2 border rounded-xl bg-slate-50 text-slate-800"
                    >
                      <option value="">Default / General</option>
                      {safeAccounts.map((acc) => (
                        <option key={acc.id} value={acc.id}>
                          {acc.name} (${acc.balance?.toLocaleString() || 0})
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="flex justify-end gap-2 pt-2 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={onClose}
                    className="px-4 py-2 border rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-50"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 bg-emerald-700 hover:bg-emerald-800 text-white rounded-xl text-xs font-bold"
                  >
                    Log Transaction
                  </button>
                </div>
              </form>
            )}

            {/* Finance: Account Form */}
            {subTab === 'account' && (
              <form onSubmit={handleFinanceAccountSubmit} className="space-y-3 text-xs sm:text-sm">
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Account Name</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Chase Checking, Revolut, M-Pesa Mobile, High-Yield Savings"
                    value={accName}
                    onChange={(e) => setAccName(e.target.value)}
                    className="w-full px-3.5 py-2 border rounded-xl bg-slate-50 focus:bg-white text-slate-800"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-slate-700 font-semibold mb-1">Account Type</label>
                    <select
                      value={accType}
                      onChange={(e) => setAccType(e.target.value)}
                      className="w-full px-3 py-2 border rounded-xl bg-slate-50 text-slate-800"
                    >
                      <option value="checking">Checking Account</option>
                      <option value="savings">High-Yield Savings</option>
                      <option value="mobile_money">Mobile Money / M-Pesa</option>
                      <option value="credit">Credit Card</option>
                      <option value="cash">Cash Wallet</option>
                      <option value="investment">Investment Brokerage</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-slate-700 font-semibold mb-1">Initial Balance ($)</label>
                    <input
                      type="number"
                      step="0.01"
                      required
                      placeholder="1500"
                      value={accBalance}
                      onChange={(e) => setAccBalance(e.target.value)}
                      className="w-full px-3.5 py-2 border rounded-xl bg-slate-50 focus:bg-white text-slate-800"
                    />
                  </div>
                </div>
                <div className="flex justify-end gap-2 pt-2 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={onClose}
                    className="px-4 py-2 border rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-50"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 bg-emerald-700 hover:bg-emerald-800 text-white rounded-xl text-xs font-bold"
                  >
                    Add Account
                  </button>
                </div>
              </form>
            )}

            {/* Finance: Savings Goal Form */}
            {subTab === 'goal' && (
              <form onSubmit={handleFinanceGoalSubmit} className="space-y-3 text-xs sm:text-sm">
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Goal Title</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. 6-Month Emergency Fund, MacBook Pro, Japan Trip"
                    value={savGoalTitle}
                    onChange={(e) => setSavGoalTitle(e.target.value)}
                    className="w-full px-3.5 py-2 border rounded-xl bg-slate-50 focus:bg-white text-slate-800"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-slate-700 font-semibold mb-1">Target Amount ($)</label>
                    <input
                      type="number"
                      required
                      placeholder="5000"
                      value={savGoalTarget}
                      onChange={(e) => setSavGoalTarget(e.target.value)}
                      className="w-full px-3.5 py-2 border rounded-xl bg-slate-50 focus:bg-white text-slate-800"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-700 font-semibold mb-1">Current Saved ($)</label>
                    <input
                      type="number"
                      placeholder="500"
                      value={savGoalCurrent}
                      onChange={(e) => setSavGoalCurrent(e.target.value)}
                      className="w-full px-3.5 py-2 border rounded-xl bg-slate-50 focus:bg-white text-slate-800"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-slate-700 font-semibold mb-1">Category</label>
                    <select
                      value={savGoalCategory}
                      onChange={(e) => setSavGoalCategory(e.target.value)}
                      className="w-full px-3 py-2 border rounded-xl bg-slate-50 text-slate-800"
                    >
                      <option value="Emergency Fund">Emergency Fund</option>
                      <option value="Tech & Hardware">Tech & Hardware</option>
                      <option value="Travel & Vacation">Travel & Vacation</option>
                      <option value="Real Estate / House">Real Estate / House</option>
                      <option value="Education">Education</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-slate-700 font-semibold mb-1">Target Deadline</label>
                    <input
                      type="date"
                      value={savGoalDeadline}
                      onChange={(e) => setSavGoalDeadline(e.target.value)}
                      className="w-full px-3 py-2 border rounded-xl bg-slate-50 text-slate-800"
                    />
                  </div>
                </div>
                <div className="flex justify-end gap-2 pt-2 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={onClose}
                    className="px-4 py-2 border rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-50"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 bg-emerald-700 hover:bg-emerald-800 text-white rounded-xl text-xs font-bold"
                  >
                    Create Savings Goal
                  </button>
                </div>
              </form>
            )}
          </div>
        )}

        {/* ========================================================================= */}
        {/* DOMAIN 3: EDUCATION ONLY */}
        {/* ========================================================================= */}
        {currentTab === 'education' && (
          <div className="space-y-4">
            <div className="grid grid-cols-3 gap-1 bg-indigo-50/70 p-1 rounded-2xl text-xs font-semibold border border-indigo-100">
              <button
                type="button"
                onClick={() => setSubTab('quest')}
                className={`py-2 rounded-xl transition-all flex items-center justify-center gap-1 ${
                  subTab === 'quest' ? 'bg-white text-indigo-900 shadow-xs font-bold' : 'text-indigo-700'
                }`}
              >
                <GraduationCap className="w-3.5 h-3.5" />
                <span>New Quest</span>
              </button>
              <button
                type="button"
                onClick={() => setSubTab('subskill')}
                className={`py-2 rounded-xl transition-all flex items-center justify-center gap-1 ${
                  subTab === 'subskill' ? 'bg-white text-indigo-900 shadow-xs font-bold' : 'text-indigo-700'
                }`}
              >
                <Layers className="w-3.5 h-3.5" />
                <span>Add Skill</span>
              </button>
              <button
                type="button"
                onClick={() => setSubTab('study')}
                className={`py-2 rounded-xl transition-all flex items-center justify-center gap-1 ${
                  subTab === 'study' ? 'bg-white text-indigo-900 shadow-xs font-bold' : 'text-indigo-700'
                }`}
              >
                <BookOpen className="w-3.5 h-3.5" />
                <span>Study Block</span>
              </button>
            </div>

            {subTab === 'quest' && (
              <form onSubmit={handleEducationQuestSubmit} className="space-y-3 text-xs sm:text-sm">
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Learning Quest / Course Title</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Distributed Systems & Microservices, Machine Learning in PyTorch"
                    value={questTitle}
                    onChange={(e) => setQuestTitle(e.target.value)}
                    className="w-full px-3.5 py-2 border rounded-xl bg-slate-50 focus:bg-white text-slate-800"
                  />
                </div>
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Domain / Category</label>
                  <select
                    value={questCategory}
                    onChange={(e) => setQuestCategory(e.target.value)}
                    className="w-full px-3 py-2 border rounded-xl bg-slate-50 text-slate-800"
                  >
                    <option value="Software Engineering">Software Engineering</option>
                    <option value="Data Science & AI">Data Science & AI</option>
                    <option value="Product & Design">Product & Design</option>
                    <option value="Business & Finance">Business & Finance</option>
                    <option value="Languages & Linguistics">Languages & Linguistics</option>
                  </select>
                </div>
                <div className="flex justify-end gap-2 pt-2 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={onClose}
                    className="px-4 py-2 border rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-50"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold"
                  >
                    Create Quest
                  </button>
                </div>
              </form>
            )}

            {subTab === 'subskill' && (
              <form onSubmit={handleEducationSkillSubmit} className="space-y-3 text-xs sm:text-sm">
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Target Quest</label>
                  <select
                    required
                    value={selectedQuestId}
                    onChange={(e) => setSelectedQuestId(e.target.value)}
                    className="w-full px-3 py-2 border rounded-xl bg-slate-50 text-slate-800"
                  >
                    <option value="">Select a Quest...</option>
                    {safeQuests.map((q) => (
                      <option key={q.id} value={q.id}>
                        {q.title} ({q.progressPercent || 0}%)
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Sub-Skill / Milestone Title</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Build gRPC Service, Implement LeetCode DFS problems"
                    value={subSkillTitle}
                    onChange={(e) => setSubSkillTitle(e.target.value)}
                    className="w-full px-3.5 py-2 border rounded-xl bg-slate-50 focus:bg-white text-slate-800"
                  />
                </div>
                <div className="flex justify-end gap-2 pt-2 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={onClose}
                    className="px-4 py-2 border rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-50"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={!selectedQuestId}
                    className="px-5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold disabled:opacity-50"
                  >
                    Add Sub-Skill
                  </button>
                </div>
              </form>
            )}

            {subTab === 'study' && (
              <form onSubmit={handleEducationStudySubmit} className="space-y-3 text-xs sm:text-sm">
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Study Topic / Assignment</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Operating Systems Chapter 5 Memory Management"
                    value={studyTopic}
                    onChange={(e) => setStudyTopic(e.target.value)}
                    className="w-full px-3.5 py-2 border rounded-xl bg-slate-50 focus:bg-white text-slate-800"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-slate-700 font-semibold mb-1">Duration (mins)</label>
                    <input
                      type="number"
                      value={studyDuration}
                      onChange={(e) => setStudyDuration(e.target.value)}
                      className="w-full px-3 py-2 border rounded-xl bg-slate-50 text-slate-800"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-700 font-semibold mb-1">Priority</label>
                    <select
                      value={studyPriority}
                      onChange={(e) => setStudyPriority(e.target.value)}
                      className="w-full px-3 py-2 border rounded-xl bg-slate-50 text-slate-800"
                    >
                      <option value="high">High Priority</option>
                      <option value="medium">Medium Priority</option>
                      <option value="low">Low Priority</option>
                    </select>
                  </div>
                </div>
                <div className="flex justify-end gap-2 pt-2 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={onClose}
                    className="px-4 py-2 border rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-50"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold"
                  >
                    Add Study Block
                  </button>
                </div>
              </form>
            )}
          </div>
        )}

        {/* ========================================================================= */}
        {/* DOMAIN 4: CAREER ONLY */}
        {/* ========================================================================= */}
        {currentTab === 'career' && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-1 bg-purple-50/70 p-1 rounded-2xl text-xs font-semibold border border-purple-100">
              <button
                type="button"
                onClick={() => setSubTab('job')}
                className={`py-2 rounded-xl transition-all flex items-center justify-center gap-1 ${
                  subTab === 'job' ? 'bg-white text-purple-900 shadow-xs font-bold' : 'text-purple-700'
                }`}
              >
                <Briefcase className="w-3.5 h-3.5" />
                <span>Job Application</span>
              </button>
              <button
                type="button"
                onClick={() => setSubTab('project')}
                className={`py-2 rounded-xl transition-all flex items-center justify-center gap-1 ${
                  subTab === 'project' ? 'bg-white text-purple-900 shadow-xs font-bold' : 'text-purple-700'
                }`}
              >
                <Layers className="w-3.5 h-3.5" />
                <span>Portfolio Project</span>
              </button>
            </div>

            {subTab === 'job' && (
              <form onSubmit={handleCareerJobSubmit} className="space-y-3 text-xs sm:text-sm">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-slate-700 font-semibold mb-1">Company Name</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Stripe, Google, Linear"
                      value={jobCompany}
                      onChange={(e) => setJobCompany(e.target.value)}
                      className="w-full px-3 py-2 border rounded-xl bg-slate-50 focus:bg-white text-slate-800"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-700 font-semibold mb-1">Role / Position</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Senior Frontend Engineer"
                      value={jobRole}
                      onChange={(e) => setJobRole(e.target.value)}
                      className="w-full px-3 py-2 border rounded-xl bg-slate-50 focus:bg-white text-slate-800"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  <div>
                    <label className="block text-slate-700 font-semibold mb-1">Location</label>
                    <input
                      type="text"
                      value={jobLocation}
                      onChange={(e) => setJobLocation(e.target.value)}
                      className="w-full px-2.5 py-2 border rounded-xl bg-slate-50 text-slate-800 text-xs"
                      placeholder="Remote / NYC"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-700 font-semibold mb-1">Salary Range</label>
                    <input
                      type="text"
                      value={jobSalary}
                      onChange={(e) => setJobSalary(e.target.value)}
                      className="w-full px-2.5 py-2 border rounded-xl bg-slate-50 text-slate-800 text-xs"
                      placeholder="$140k - $160k"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-700 font-semibold mb-1">Status</label>
                    <select
                      value={jobStatus}
                      onChange={(e) => setJobStatus(e.target.value)}
                      className="w-full px-2.5 py-2 border rounded-xl bg-slate-50 text-slate-800 text-xs"
                    >
                      <option value="applied">Applied</option>
                      <option value="screening">Screening</option>
                      <option value="interview">Technical Interview</option>
                      <option value="offer">Offer Received</option>
                      <option value="rejected">Rejected</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Job URL / Referral Notes</label>
                  <input
                    type="text"
                    placeholder="https://company.com/jobs/123"
                    value={jobUrl}
                    onChange={(e) => setJobUrl(e.target.value)}
                    className="w-full px-3 py-2 border rounded-xl bg-slate-50 text-slate-800"
                  />
                </div>
                <div className="flex justify-end gap-2 pt-2 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={onClose}
                    className="px-4 py-2 border rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-50"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-xl text-xs font-bold"
                  >
                    Log Job Application
                  </button>
                </div>
              </form>
            )}

            {subTab === 'project' && (
              <form onSubmit={handleCareerProjectSubmit} className="space-y-3 text-xs sm:text-sm">
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Project Title</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. AI-Powered Code Reviewer, High-Frequency Trading Bot"
                    value={projTitle}
                    onChange={(e) => setProjTitle(e.target.value)}
                    className="w-full px-3.5 py-2 border rounded-xl bg-slate-50 focus:bg-white text-slate-800"
                  />
                </div>
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Tech Stack (comma separated)</label>
                  <input
                    type="text"
                    placeholder="React, TypeScript, Tailwind, Node.js, PostgreSQL"
                    value={projTech}
                    onChange={(e) => setProjTech(e.target.value)}
                    className="w-full px-3 py-2 border rounded-xl bg-slate-50 text-slate-800"
                  />
                </div>
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Short Description</label>
                  <textarea
                    rows={2}
                    placeholder="What problem does this project solve?"
                    value={projDesc}
                    onChange={(e) => setProjDesc(e.target.value)}
                    className="w-full px-3 py-2 border rounded-xl bg-slate-50 text-slate-800"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-slate-700 font-semibold mb-1">GitHub URL</label>
                    <input
                      type="url"
                      placeholder="https://github.com/user/repo"
                      value={projGithub}
                      onChange={(e) => setProjGithub(e.target.value)}
                      className="w-full px-3 py-2 border rounded-xl bg-slate-50 text-slate-800"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-700 font-semibold mb-1">Live Demo URL</label>
                    <input
                      type="url"
                      placeholder="https://myproject.com"
                      value={projLive}
                      onChange={(e) => setProjLive(e.target.value)}
                      className="w-full px-3 py-2 border rounded-xl bg-slate-50 text-slate-800"
                    />
                  </div>
                </div>
                <div className="flex justify-end gap-2 pt-2 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={onClose}
                    className="px-4 py-2 border rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-50"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-xl text-xs font-bold"
                  >
                    Add Project
                  </button>
                </div>
              </form>
            )}
          </div>
        )}

        {/* ========================================================================= */}
        {/* DOMAIN 5: GOALS, HABITS & TASKS ONLY */}
        {/* ========================================================================= */}
        {currentTab === 'goals' && (
          <div className="space-y-4">
            <div className="grid grid-cols-3 gap-1 bg-amber-50/70 p-1 rounded-2xl text-xs font-semibold border border-amber-100">
              <button
                type="button"
                onClick={() => setSubTab('goal')}
                className={`py-2 rounded-xl transition-all flex items-center justify-center gap-1 ${
                  subTab === 'goal' ? 'bg-white text-amber-900 shadow-xs font-bold' : 'text-amber-700'
                }`}
              >
                <Target className="w-3.5 h-3.5" />
                <span>Goal</span>
              </button>
              <button
                type="button"
                onClick={() => setSubTab('habit')}
                className={`py-2 rounded-xl transition-all flex items-center justify-center gap-1 ${
                  subTab === 'habit' ? 'bg-white text-amber-900 shadow-xs font-bold' : 'text-amber-700'
                }`}
              >
                <Flame className="w-3.5 h-3.5" />
                <span>Habit</span>
              </button>
              <button
                type="button"
                onClick={() => setSubTab('task')}
                className={`py-2 rounded-xl transition-all flex items-center justify-center gap-1 ${
                  subTab === 'task' ? 'bg-white text-amber-900 shadow-xs font-bold' : 'text-amber-700'
                }`}
              >
                <CheckSquare className="w-3.5 h-3.5" />
                <span>Task</span>
              </button>
            </div>

            {subTab === 'goal' && (
              <form onSubmit={handleGoalsGoalSubmit} className="space-y-3 text-xs sm:text-sm">
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Goal Title</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Complete 50 LeetCode Problems, Run 10K under 50m"
                    value={goalTitle}
                    onChange={(e) => setGoalTitle(e.target.value)}
                    className="w-full px-3.5 py-2 border rounded-xl bg-slate-50 focus:bg-white text-slate-800"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-slate-700 font-semibold mb-1">Pillar Area</label>
                    <select
                      value={goalArea}
                      onChange={(e) => setGoalArea(e.target.value)}
                      className="w-full px-3 py-2 border rounded-xl bg-slate-50 text-slate-800"
                    >
                      <option value="education">Education</option>
                      <option value="career">Career</option>
                      <option value="finance">Finance</option>
                      <option value="health">Health</option>
                      <option value="social">Social</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-slate-700 font-semibold mb-1">Target Date</label>
                    <input
                      type="date"
                      value={goalDeadline}
                      onChange={(e) => setGoalDeadline(e.target.value)}
                      className="w-full px-3 py-2 border rounded-xl bg-slate-50 text-slate-800"
                    />
                  </div>
                </div>
                <div className="flex justify-end gap-2 pt-2 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={onClose}
                    className="px-4 py-2 border rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-50"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 bg-amber-600 hover:bg-amber-700 text-white rounded-xl text-xs font-bold"
                  >
                    Create Goal
                  </button>
                </div>
              </form>
            )}

            {subTab === 'habit' && (
              <form onSubmit={handleGoalsHabitSubmit} className="space-y-3 text-xs sm:text-sm">
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Habit Name</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Read 20 pages, Morning stretch, 1 LeetCode problem"
                    value={habitTitle}
                    onChange={(e) => setHabitTitle(e.target.value)}
                    className="w-full px-3.5 py-2 border rounded-xl bg-slate-50 focus:bg-white text-slate-800"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-slate-700 font-semibold mb-1">Pillar Area</label>
                    <select
                      value={habitArea}
                      onChange={(e) => setHabitArea(e.target.value)}
                      className="w-full px-3 py-2 border rounded-xl bg-slate-50 text-slate-800"
                    >
                      <option value="health">Health</option>
                      <option value="education">Education</option>
                      <option value="career">Career</option>
                      <option value="social">Social</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-slate-700 font-semibold mb-1">Frequency</label>
                    <select
                      value={habitFrequency}
                      onChange={(e) => setHabitFrequency(e.target.value)}
                      className="w-full px-3 py-2 border rounded-xl bg-slate-50 text-slate-800"
                    >
                      <option value="daily">Daily</option>
                      <option value="weekdays">Weekdays</option>
                      <option value="weekly">Weekly</option>
                    </select>
                  </div>
                </div>
                <div className="flex justify-end gap-2 pt-2 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={onClose}
                    className="px-4 py-2 border rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-50"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 bg-amber-600 hover:bg-amber-700 text-white rounded-xl text-xs font-bold"
                  >
                    Add Habit
                  </button>
                </div>
              </form>
            )}

            {subTab === 'task' && (
              <form onSubmit={handleGoalsTaskSubmit} className="space-y-3 text-xs sm:text-sm">
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Action Task Title</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Submit quarterly tax documents, Finish Figma wireframe"
                    value={taskTitle}
                    onChange={(e) => setTaskTitle(e.target.value)}
                    className="w-full px-3.5 py-2 border rounded-xl bg-slate-50 focus:bg-white text-slate-800"
                  />
                </div>
                <div className="grid grid-cols-3 gap-2">
                  <div>
                    <label className="block text-slate-700 font-semibold mb-1">Priority</label>
                    <select
                      value={taskPriority}
                      onChange={(e) => setTaskPriority(e.target.value)}
                      className="w-full px-2.5 py-2 border rounded-xl bg-slate-50 text-slate-800 text-xs"
                    >
                      <option value="high">High</option>
                      <option value="medium">Medium</option>
                      <option value="low">Low</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-slate-700 font-semibold mb-1">Pillar Area</label>
                    <select
                      value={taskArea}
                      onChange={(e) => setTaskArea(e.target.value)}
                      className="w-full px-2.5 py-2 border rounded-xl bg-slate-50 text-slate-800 text-xs"
                    >
                      <option value="education">Education</option>
                      <option value="career">Career</option>
                      <option value="health">Health</option>
                      <option value="finance">Finance</option>
                      <option value="social">Social</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-slate-700 font-semibold mb-1">Due Date</label>
                    <input
                      type="date"
                      value={taskDueDate}
                      onChange={(e) => setTaskDueDate(e.target.value)}
                      className="w-full px-2.5 py-2 border rounded-xl bg-slate-50 text-slate-800 text-xs"
                    />
                  </div>
                </div>
                <div className="flex justify-end gap-2 pt-2 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={onClose}
                    className="px-4 py-2 border rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-50"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 bg-amber-600 hover:bg-amber-700 text-white rounded-xl text-xs font-bold"
                  >
                    Add Task
                  </button>
                </div>
              </form>
            )}
          </div>
        )}

        {/* ========================================================================= */}
        {/* DOMAIN 6: SOCIAL & JOURNAL ONLY */}
        {/* ========================================================================= */}
        {currentTab === 'social' && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-1 bg-rose-50/70 p-1 rounded-2xl text-xs font-semibold border border-rose-100">
              <button
                type="button"
                onClick={() => setSubTab('journal')}
                className={`py-2 rounded-xl transition-all flex items-center justify-center gap-1 ${
                  subTab === 'journal' ? 'bg-white text-rose-900 shadow-xs font-bold' : 'text-rose-700'
                }`}
              >
                <BookOpen className="w-3.5 h-3.5" />
                <span>Journal Entry</span>
              </button>
              <button
                type="button"
                onClick={() => setSubTab('friend')}
                className={`py-2 rounded-xl transition-all flex items-center justify-center gap-1 ${
                  subTab === 'friend' ? 'bg-white text-rose-900 shadow-xs font-bold' : 'text-rose-700'
                }`}
              >
                <Users className="w-3.5 h-3.5" />
                <span>Close Friend</span>
              </button>
            </div>

            {subTab === 'journal' && (
              <form onSubmit={handleSocialJournalSubmit} className="space-y-3 text-xs sm:text-sm">
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Title / Reflection Prompt</label>
                  <input
                    type="text"
                    placeholder="e.g. Midweek Gratitude, Big Breakthrough on Project"
                    value={journalTitle}
                    onChange={(e) => setJournalTitle(e.target.value)}
                    className="w-full px-3.5 py-2 border rounded-xl bg-slate-50 focus:bg-white text-slate-800"
                  />
                </div>
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Reflection / Memories</label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Write your honest thoughts, lessons learned, or moments of gratitude..."
                    value={journalContent}
                    onChange={(e) => setJournalContent(e.target.value)}
                    className="w-full px-3.5 py-2 border rounded-xl bg-slate-50 focus:bg-white text-slate-800 leading-relaxed"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-slate-700 font-semibold mb-1">Emotional Mood</label>
                    <select
                      value={journalMood}
                      onChange={(e) => setJournalMood(e.target.value)}
                      className="w-full px-3 py-2 border rounded-xl bg-slate-50 text-slate-800"
                    >
                      <option value="reflective">🌿 Reflective & Calm</option>
                      <option value="grateful">✨ Grateful & Content</option>
                      <option value="excited">🚀 Excited & Inspired</option>
                      <option value="challenged">🧗 Challenged / Learning</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-slate-700 font-semibold mb-1">Tags (comma-separated)</label>
                    <input
                      type="text"
                      placeholder="gratitude, growth, coding"
                      value={journalTags}
                      onChange={(e) => setJournalTags(e.target.value)}
                      className="w-full px-3 py-2 border rounded-xl bg-slate-50 text-slate-800"
                    />
                  </div>
                </div>
                <div className="flex justify-end gap-2 pt-2 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={onClose}
                    className="px-4 py-2 border rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-50"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 bg-rose-600 hover:bg-rose-700 text-white rounded-xl text-xs font-bold"
                  >
                    Save Reflection
                  </button>
                </div>
              </form>
            )}

            {subTab === 'friend' && (
              <form onSubmit={handleSocialFriendSubmit} className="space-y-3 text-xs sm:text-sm">
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Friend / Contact Name</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Alex Rivera, Mom, Marcus (Mentor)"
                    value={friendName}
                    onChange={(e) => setFriendName(e.target.value)}
                    className="w-full px-3.5 py-2 border rounded-xl bg-slate-50 focus:bg-white text-slate-800"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-slate-700 font-semibold mb-1">Relationship</label>
                    <select
                      value={friendRelation}
                      onChange={(e) => setFriendRelation(e.target.value)}
                      className="w-full px-3 py-2 border rounded-xl bg-slate-50 text-slate-800"
                    >
                      <option value="Best Friend">Best Friend</option>
                      <option value="Family">Family Member</option>
                      <option value="Close Friend">Close Friend</option>
                      <option value="Mentor / Coach">Mentor / Coach</option>
                      <option value="Colleague / Peer">Colleague / Peer</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-slate-700 font-semibold mb-1">Catch-up Goal</label>
                    <select
                      value={friendFreq}
                      onChange={(e) => setFriendFreq(e.target.value)}
                      className="w-full px-3 py-2 border rounded-xl bg-slate-50 text-slate-800"
                    >
                      <option value="weekly">Weekly</option>
                      <option value="biweekly">Every 2 Weeks</option>
                      <option value="monthly">Monthly</option>
                      <option value="quarterly">Quarterly</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Notes / Birthday / Topics</label>
                  <input
                    type="text"
                    placeholder="e.g. Birthday Nov 12, loves hiking and tech"
                    value={friendNotes}
                    onChange={(e) => setFriendNotes(e.target.value)}
                    className="w-full px-3 py-2 border rounded-xl bg-slate-50 text-slate-800"
                  />
                </div>
                <div className="flex justify-end gap-2 pt-2 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={onClose}
                    className="px-4 py-2 border rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-50"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 bg-rose-600 hover:bg-rose-700 text-white rounded-xl text-xs font-bold"
                  >
                    Add to Circle
                  </button>
                </div>
              </form>
            )}
          </div>
        )}

        {/* ========================================================================= */}
        {/* DOMAIN 7: CALENDAR ONLY */}
        {/* ========================================================================= */}
        {currentTab === 'calendar' && (
          <form onSubmit={handleCalendarEventSubmit} className="space-y-3 text-xs sm:text-sm">
            <div>
              <label className="block text-slate-700 font-semibold mb-1">Event Title</label>
              <input
                type="text"
                required
                autoFocus
                placeholder="e.g. Sprint Planning, Doctor Checkup, 10K Training Run"
                value={eventTitle}
                onChange={(e) => setEventTitle(e.target.value)}
                className="w-full px-3.5 py-2 border rounded-xl bg-slate-50 focus:bg-white text-slate-800"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-slate-700 font-semibold mb-1">Event Date</label>
                <input
                  type="date"
                  required
                  value={eventDate}
                  onChange={(e) => setEventDate(e.target.value)}
                  className="w-full px-3 py-2 border rounded-xl bg-slate-50 text-slate-800"
                />
              </div>
              <div>
                <label className="block text-slate-700 font-semibold mb-1">Life Pillar Area</label>
                <select
                  value={eventArea}
                  onChange={(e) => setEventArea(e.target.value)}
                  className="w-full px-3 py-2 border rounded-xl bg-slate-50 text-slate-800"
                >
                  <option value="career">Career / Work</option>
                  <option value="education">Education / Study</option>
                  <option value="health">Health / Fitness</option>
                  <option value="finance">Finance / Business</option>
                  <option value="social">Social / Personal</option>
                </select>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-slate-700 font-semibold mb-1">Start Time</label>
                <input
                  type="text"
                  placeholder="10:00 AM"
                  value={eventTime}
                  onChange={(e) => setEventTime(e.target.value)}
                  className="w-full px-3 py-2 border rounded-xl bg-slate-50 text-slate-800"
                />
              </div>
              <div>
                <label className="block text-slate-700 font-semibold mb-1">End Time</label>
                <input
                  type="text"
                  placeholder="11:30 AM"
                  value={eventEndTime}
                  onChange={(e) => setEventEndTime(e.target.value)}
                  className="w-full px-3 py-2 border rounded-xl bg-slate-50 text-slate-800"
                />
              </div>
            </div>
            <div>
              <label className="block text-slate-700 font-semibold mb-1">Location / Video Link</label>
              <input
                type="text"
                placeholder="Google Meet link or physical location"
                value={eventLocation}
                onChange={(e) => setEventLocation(e.target.value)}
                className="w-full px-3 py-2 border rounded-xl bg-slate-50 text-slate-800"
              />
            </div>
            <div className="flex justify-end gap-2 pt-2 border-t border-slate-100">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 border rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold"
              >
                Schedule Event
              </button>
            </div>
          </form>
        )}

        {/* ========================================================================= */}
        {/* DOMAIN 8: WEEKLY REVIEW ONLY */}
        {/* ========================================================================= */}
        {currentTab === 'reviews' && (
          <form onSubmit={handleReviewsReviewSubmit} className="space-y-3 text-xs sm:text-sm">
            <div>
              <label className="block text-slate-700 font-semibold mb-1">Review Period Label</label>
              <input
                type="text"
                required
                value={reviewWeek}
                onChange={(e) => setReviewWeek(e.target.value)}
                className="w-full px-3.5 py-2 border rounded-xl bg-slate-50 focus:bg-white text-slate-800"
              />
            </div>
            <div>
              <label className="block text-slate-700 font-semibold mb-1">🌟 Top Wins & Progress</label>
              <textarea
                rows={2}
                placeholder="What went exceptionally well across health, career, and finance?"
                value={reviewWins}
                onChange={(e) => setReviewWins(e.target.value)}
                className="w-full px-3 py-2 border rounded-xl bg-slate-50 text-slate-800"
              />
            </div>
            <div>
              <label className="block text-slate-700 font-semibold mb-1">🧗 Challenges & Lessons</label>
              <textarea
                rows={2}
                placeholder="What was friction-heavy or needs adjustment?"
                value={reviewBlockers}
                onChange={(e) => setReviewBlockers(e.target.value)}
                className="w-full px-3 py-2 border rounded-xl bg-slate-50 text-slate-800"
              />
            </div>
            <div className="grid grid-cols-3 gap-3">
              <div className="col-span-2">
                <label className="block text-slate-700 font-semibold mb-1">🎯 Next Week Top Priorities</label>
                <input
                  type="text"
                  placeholder="3 key needle-movers for next week"
                  value={reviewPriorities}
                  onChange={(e) => setReviewPriorities(e.target.value)}
                  className="w-full px-3 py-2 border rounded-xl bg-slate-50 text-slate-800"
                />
              </div>
              <div>
                <label className="block text-slate-700 font-semibold mb-1">Life Score (1-10)</label>
                <select
                  value={reviewScore}
                  onChange={(e) => setReviewScore(e.target.value)}
                  className="w-full px-3 py-2 border rounded-xl bg-slate-50 text-slate-800 font-bold text-center"
                >
                  {[10, 9, 8, 7, 6, 5, 4, 3, 2, 1].map((num) => (
                    <option key={num} value={num}>
                      {num} / 10
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div className="flex justify-end gap-2 pt-2 border-t border-slate-100">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 border rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 bg-teal-600 hover:bg-teal-700 text-white rounded-xl text-xs font-bold"
              >
                Save Weekly Review
              </button>
            </div>
          </form>
        )}

        {/* ========================================================================= */}
        {/* DOMAIN 9: HOME DAILY CAPTURE ONLY */}
        {/* ========================================================================= */}
        {currentTab === 'home' && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-1 bg-slate-100 p-1 rounded-2xl text-xs font-semibold">
              <button
                type="button"
                onClick={() => setSubTab('focus')}
                className={`py-2 rounded-xl transition-all flex items-center justify-center gap-1 ${
                  subTab === 'focus' ? 'bg-white text-slate-900 shadow-xs font-bold' : 'text-slate-600'
                }`}
              >
                <Target className="w-3.5 h-3.5" />
                <span>Today's Focus</span>
              </button>
              <button
                type="button"
                onClick={() => setSubTab('note')}
                className={`py-2 rounded-xl transition-all flex items-center justify-center gap-1 ${
                  subTab === 'note' ? 'bg-white text-slate-900 shadow-xs font-bold' : 'text-slate-600'
                }`}
              >
                <FileText className="w-3.5 h-3.5" />
                <span>Daily Thought</span>
              </button>
            </div>

            {subTab === 'focus' && (
              <form onSubmit={handleHomeFocusSubmit} className="space-y-3 text-xs sm:text-sm">
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Today's Priority Focus Item</label>
                  <input
                    type="text"
                    required
                    autoFocus
                    placeholder="e.g. Ship authentication feature, Complete 5K training run"
                    value={homeFocusText}
                    onChange={(e) => setHomeFocusText(e.target.value)}
                    className="w-full px-3.5 py-2 border rounded-xl bg-slate-50 focus:bg-white text-slate-800"
                  />
                </div>
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Pillar Area</label>
                  <select
                    value={homeFocusArea}
                    onChange={(e) => setHomeFocusArea(e.target.value)}
                    className="w-full px-3 py-2 border rounded-xl bg-slate-50 text-slate-800"
                  >
                    <option value="education">Education</option>
                    <option value="career">Career</option>
                    <option value="health">Health</option>
                    <option value="finance">Finance</option>
                    <option value="social">Social</option>
                  </select>
                </div>
                <div className="flex justify-end gap-2 pt-2 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={onClose}
                    className="px-4 py-2 border rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-50"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold"
                  >
                    Add to Focus
                  </button>
                </div>
              </form>
            )}

            {subTab === 'note' && (
              <form onSubmit={handleHomeNoteSubmit} className="space-y-3 text-xs sm:text-sm">
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Quick Thought / Capture</label>
                  <textarea
                    rows={3}
                    required
                    autoFocus
                    placeholder="Record a thought, insight, or reminder for today..."
                    value={homeNoteText}
                    onChange={(e) => setHomeNoteText(e.target.value)}
                    className="w-full px-3.5 py-2 border rounded-xl bg-slate-50 focus:bg-white text-slate-800"
                  />
                </div>
                <label className="flex items-center gap-2 cursor-pointer text-xs text-slate-700">
                  <input
                    type="checkbox"
                    checked={homeSaveToJournal}
                    onChange={(e) => setHomeSaveToJournal(e.target.checked)}
                    className="rounded text-emerald-600"
                  />
                  <span>Also save to Reflections Journal</span>
                </label>
                <div className="flex justify-end gap-2 pt-2 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={onClose}
                    className="px-4 py-2 border rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-50"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold"
                  >
                    Save Note
                  </button>
                </div>
              </form>
            )}
          </div>
        )}

        {/* ========================================================================= */}
        {/* DOMAIN 10: CONNECTIONS / OTHER ONLY */}
        {/* ========================================================================= */}
        {currentTab === 'connections' && (
          <form onSubmit={handleHealthWorkoutSubmit} className="space-y-3 text-xs sm:text-sm">
            <div className="p-3 bg-orange-50 rounded-xl border border-orange-100 text-xs text-orange-900 font-medium">
              Log a manual GPS/Strava workout without needing any paid subscriptions or external API setup.
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-slate-700 font-semibold mb-1">Sport Type</label>
                <select
                  value={sportType}
                  onChange={(e) => setSportType(e.target.value)}
                  className="w-full px-3 py-2 border rounded-xl bg-slate-50 text-slate-800"
                >
                  <option value="Run">Run</option>
                  <option value="Ride">Ride</option>
                  <option value="Walk">Walk</option>
                  <option value="Hike">Hike</option>
                  <option value="Swim">Swim</option>
                  <option value="WeightTraining">Strength</option>
                </select>
              </div>
              <div>
                <label className="block text-slate-700 font-semibold mb-1">Workout Title</label>
                <input
                  type="text"
                  placeholder="e.g. Morning 5K Pace Run"
                  value={workoutName}
                  onChange={(e) => setWorkoutName(e.target.value)}
                  className="w-full px-3 py-2 border rounded-xl bg-slate-50 text-slate-800"
                />
              </div>
            </div>
            <div className="grid grid-cols-3 gap-2">
              <div>
                <label className="block text-slate-700 font-semibold mb-1">Distance (km)</label>
                <input
                  type="number"
                  step="0.1"
                  value={workoutDistance}
                  onChange={(e) => setWorkoutDistance(e.target.value)}
                  className="w-full px-3 py-2 border rounded-xl bg-slate-50 text-slate-800"
                />
              </div>
              <div>
                <label className="block text-slate-700 font-semibold mb-1">Duration (min)</label>
                <input
                  type="number"
                  value={workoutDuration}
                  onChange={(e) => setWorkoutDuration(e.target.value)}
                  className="w-full px-3 py-2 border rounded-xl bg-slate-50 text-slate-800"
                />
              </div>
              <div>
                <label className="block text-slate-700 font-semibold mb-1">Heart Rate (bpm)</label>
                <input
                  type="number"
                  value={workoutHR}
                  onChange={(e) => setWorkoutHR(e.target.value)}
                  className="w-full px-3 py-2 border rounded-xl bg-slate-50 text-slate-800"
                />
              </div>
            </div>
            <div className="flex justify-end gap-2 pt-2 border-t border-slate-100">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 border rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 bg-[#fc4c02] hover:bg-[#e34402] text-white rounded-xl text-xs font-bold"
              >
                Save Workout Log
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
