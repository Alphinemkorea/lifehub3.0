/**
 * Gamification & Achievement Badges System
 */

export const BADGE_DEFINITIONS = [
  {
    id: 'first_step',
    title: 'First Step Taken',
    category: 'General',
    description: 'Create your custom LifeHub account or customize your pillars.',
    icon: 'Footprints',
    color: 'emerald',
    xpReward: 50,
    checkUnlocked: (data) => Boolean(data?.user?.onboardingCompleted),
  },
  {
    id: 'deep_work_scholar',
    title: 'Deep Work Scholar',
    category: 'Education',
    description: 'Log 5+ hours of focused deep study sprints.',
    icon: 'Brain',
    color: 'blue',
    xpReward: 150,
    checkUnlocked: (data) => {
      const totalMinutes = (data?.studySessions || []).reduce((sum, s) => sum + (s.durationMinutes || 0), 0);
      return totalMinutes >= 300;
    },
  },
  {
    id: 'iron_streak',
    title: '7-Day Iron Habit',
    category: 'Discipline',
    description: 'Build an active streak of at least 7 days on any habit.',
    icon: 'Flame',
    color: 'amber',
    xpReward: 200,
    checkUnlocked: (data) => {
      return (data?.habits || []).some((h) => (h.streak || 0) >= 7);
    },
  },
  {
    id: 'polymath_builder',
    title: 'Polymath Builder',
    category: 'Career & Projects',
    description: 'Have 2 or more academic / software portfolio projects.',
    icon: 'FolderGit2',
    color: 'indigo',
    xpReward: 120,
    checkUnlocked: (data) => {
      const projs = (data?.academicProjects || []).concat(data?.portfolioProjects || []);
      return projs.length >= 2;
    },
  },
  {
    id: 'savings_master',
    title: 'Fortress of Wealth',
    category: 'Finance',
    description: 'Reach 100% on any savings goal or save over 10,000 in your account.',
    icon: 'PiggyBank',
    color: 'teal',
    xpReward: 250,
    checkUnlocked: (data) => {
      const hasCompleteSavings = (data?.savingsGoals || []).some(
        (g) => g.targetAmount > 0 && g.currentAmount >= g.targetAmount
      );
      const totalNetWorth = (data?.accounts || []).reduce((sum, a) => sum + (a.balance || 0), 0);
      return hasCompleteSavings || totalNetWorth >= 10000;
    },
  },
  {
    id: 'zen_master',
    title: 'Vitality & Hydration',
    category: 'Health',
    description: 'Log daily health metrics or achieve 7+ hours of sleep.',
    icon: 'HeartPulse',
    color: 'rose',
    xpReward: 100,
    checkUnlocked: (data) => {
      return (data?.dailyHealthLogs || []).length > 0 || (data?.workoutLogs || []).length > 0;
    },
  },
  {
    id: 'academic_architect',
    title: 'Academic Architect',
    category: 'Education',
    description: 'Register 3 or more active academic modules or courses.',
    icon: 'GraduationCap',
    color: 'purple',
    xpReward: 150,
    checkUnlocked: (data) => (data?.academicCourses || []).length >= 3,
  },
];

/**
 * Calculates current XP, level (1-10+), and list of unlocked/locked achievements
 */
export function calculateUserGamification(data) {
  let earnedXP = 100; // Base starter XP
  const badges = BADGE_DEFINITIONS.map((badge) => {
    const isUnlocked = badge.checkUnlocked(data);
    if (isUnlocked) {
      earnedXP += badge.xpReward;
    }
    return {
      ...badge,
      unlocked: isUnlocked,
    };
  });

  // Additional dynamic XP calculation
  const completedHabits = (data?.habits || []).filter((h) => h.completedToday).length;
  const completedTasks = (data?.tasks || []).filter((t) => t.completed).length;
  const completedAssignments = (data?.academicAssignments || []).filter((a) => a.status === 'completed').length;
  const studySessionsCount = (data?.studySessions || []).length;
  const focusItemsDone = (data?.focusItems || []).filter((f) => f.completed).length;

  earnedXP += completedHabits * 15;
  earnedXP += completedTasks * 10;
  earnedXP += completedAssignments * 25;
  earnedXP += studySessionsCount * 20;
  earnedXP += focusItemsDone * 10;

  // Level formula: Level = Math.floor(Math.sqrt(XP / 100)) + 1
  const currentLevel = Math.max(1, Math.floor(Math.sqrt(earnedXP / 75)) + 1);
  const nextLevelXP = Math.pow(currentLevel, 2) * 75;
  const prevLevelXP = Math.pow(currentLevel - 1, 2) * 75;
  const progressInLevel = Math.min(
    100,
    Math.max(0, Math.round(((earnedXP - prevLevelXP) / (nextLevelXP - prevLevelXP)) * 100))
  );

  const getRankTitle = (lvl) => {
    if (lvl <= 2) return 'Novice Optimizer';
    if (lvl <= 4) return 'Focused Practitioner';
    if (lvl <= 6) return 'Disciplined Scholar';
    if (lvl <= 8) return 'Master Architect';
    return 'Grandmaster Sovereign';
  };

  return {
    totalXP: earnedXP,
    level: currentLevel,
    rankTitle: getRankTitle(currentLevel),
    progressPercent: progressInLevel,
    nextLevelXP,
    badges,
    unlockedCount: badges.filter((b) => b.unlocked).length,
    totalBadgesCount: badges.length,
  };
}
