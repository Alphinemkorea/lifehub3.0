/**
 * Unified Life Score (0 - 100) & AI Debrief Generator
 */

export function calculateLifeScore(data) {
  // 1. Education & Deep Work Pillar (Weight: 25%)
  const studySessions = data?.studySessions || [];
  const totalStudyMinutes = studySessions.reduce((sum, s) => sum + (s.durationMinutes || 0), 0);
  const coursesCount = (data?.academicCourses || []).length;
  const assignments = data?.academicAssignments || [];
  const completedAssignments = assignments.filter((a) => a.status === 'completed').length;
  
  // Weekly target ~300 mins (5h) deep study
  const studyScore = Math.min(100, Math.round((totalStudyMinutes / 300) * 80 + (coursesCount > 0 ? 20 : 0)));
  const assignmentScore = assignments.length > 0 ? Math.round((completedAssignments / assignments.length) * 100) : 85;
  const educationPillar = Math.round((studyScore * 0.6) + (assignmentScore * 0.4));

  // 2. Habits & Daily Discipline Pillar (Weight: 25%)
  const habits = data?.habits || [];
  let habitScore = 70; // baseline if empty
  if (habits.length > 0) {
    const doneCount = habits.filter((h) => h.completedToday).length;
    const avgStreak = habits.reduce((sum, h) => sum + (h.streak || 0), 0) / habits.length;
    const streakBonus = Math.min(30, avgStreak * 5);
    habitScore = Math.min(100, Math.round((doneCount / habits.length) * 70 + streakBonus));
  }

  // 3. Financial Discipline Pillar (Weight: 25%)
  const accounts = data?.accounts || [];
  const transactions = data?.transactions || [];
  const savingsGoals = data?.savingsGoals || [];
  let financePillar = 75;
  if (accounts.length > 0 || transactions.length > 0 || savingsGoals.length > 0) {
    const totalBalance = accounts.reduce((sum, a) => sum + (a.balance || 0), 0);
    const savingsRatio = savingsGoals.length > 0
      ? savingsGoals.reduce((sum, g) => sum + Math.min(1, (g.currentAmount || 0) / (g.targetAmount || 1)), 0) / savingsGoals.length
      : 0.7;
    financePillar = Math.min(100, Math.round((savingsRatio * 50) + (totalBalance > 0 ? 50 : 25)));
  }

  // 4. Health & Vitality Pillar (Weight: 25%)
  const dailyHealthLogs = data?.dailyHealthLogs || [];
  const workoutLogs = data?.workoutLogs || [];
  let healthPillar = 75;
  if (dailyHealthLogs.length > 0 || workoutLogs.length > 0) {
    const latestHealth = dailyHealthLogs[0];
    const sleepHours = latestHealth?.sleepHours || 7.5;
    const waterLiters = latestHealth?.waterLiters || 2.0;
    const sleepScore = Math.min(100, Math.round((sleepHours / 8.0) * 100));
    const waterScore = Math.min(100, Math.round((waterLiters / 2.5) * 100));
    healthPillar = Math.round((sleepScore * 0.5) + (waterScore * 0.3) + (workoutLogs.length > 0 ? 20 : 10));
  }

  // Total Life Score
  const totalScore = Math.round(
    (educationPillar * 0.25) +
    (habitScore * 0.25) +
    (financePillar * 0.25) +
    (healthPillar * 0.25)
  );

  const getTier = (score) => {
    if (score >= 90) return { label: 'Optimal Flow', color: 'emerald', message: 'You are operating at peak discipline and harmony!' };
    if (score >= 75) return { label: 'Strong Trajectory', color: 'blue', message: 'Consistent progress across all core pillars.' };
    if (score >= 60) return { label: 'Steady Progress', color: 'amber', message: 'Good baseline, focus on deep study and habit streaks.' };
    return { label: 'Re-alignment Needed', color: 'rose', message: 'Schedule a focus block and complete your daily checklist.' };
  };

  return {
    totalScore: Math.min(100, Math.max(10, totalScore)),
    tier: getTier(totalScore),
    pillars: [
      { name: 'Academics & Deep Work', score: educationPillar, icon: 'GraduationCap', color: 'blue', note: `${(totalStudyMinutes / 60).toFixed(1)}h deep study logged` },
      { name: 'Habits & Discipline', score: habitScore, icon: 'CheckCircle2', color: 'purple', note: `${habits.filter(h => h.completedToday).length} of ${habits.length} habits done today` },
      { name: 'Financial Fortress', score: financePillar, icon: 'PiggyBank', color: 'emerald', note: `${savingsGoals.length} active savings targets` },
      { name: 'Health & Vitality', score: healthPillar, icon: 'HeartPulse', color: 'rose', note: 'Sleep & hydration equilibrium' },
    ],
  };
}
