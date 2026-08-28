import React, { useState } from 'react';
import {
  Activity,
  Droplets,
  Moon,
  Dumbbell,
  Scale,
  Plus,
  Flame,
  Smile,
  Heart,
  Calendar
} from 'lucide-react';

export const HealthModule = ({
  data,
  onUpdateHealthProfile,
  onAddDailyHealthLog,
  onAddWeightLog,
  onAddHabit,
}) => {
  const [showLogModal, setShowLogModal] = useState(false);
  const [activeLogTab, setActiveLogTab] = useState('workout'); // 'workout' | 'weight' | 'wellness'

  // Workout form states
  const [workoutTitle, setWorkoutTitle] = useState('');
  const [workoutType, setWorkoutType] = useState('Run');
  const [workoutDuration, setWorkoutDuration] = useState('');
  const [workoutDistance, setWorkoutDistance] = useState('');
  const [workoutCalories, setWorkoutCalories] = useState('');

  // Wellness form states
  const [water, setWater] = useState('');
  const [sleep, setSleep] = useState('');
  const [mood, setMood] = useState('good');
  const [weightInput, setWeightInput] = useState(
    data?.healthProfile?.weightKg ? data.healthProfile.weightKg.toString() : ''
  );

  const activities = data?.recentActivities || data?.workoutLogs || [];
  const currentWeight = data?.healthProfile?.weightKg || null;
  const targetWeight = data?.healthProfile?.targetWeightKg || null;
  const safeDailyLogs = data?.dailyHealthLogs || [];

  const latestWellness = safeDailyLogs[0] || null;

  const handleSaveWorkout = (e) => {
    e.preventDefault();
    if (!workoutTitle.trim()) return;

    if (onAddDailyHealthLog) {
      onAddDailyHealthLog({
        waterLiters: latestWellness?.waterLiters || 0,
        sleepHours: latestWellness?.sleepHours || 0,
        workoutMinutes: Number(workoutDuration) || 30,
        workoutTitle: workoutTitle.trim(),
        workoutType,
        workoutDistance: Number(workoutDistance) || 0,
        workoutCalories: Number(workoutCalories) || 0,
        mood: latestWellness?.mood || 'good',
        date: new Date().toISOString().split('T')[0],
      });
    }

    setWorkoutTitle('');
    setWorkoutDuration('');
    setWorkoutDistance('');
    setWorkoutCalories('');
    setShowLogModal(false);
  };

  const handleSaveWellness = (e) => {
    e.preventDefault();
    if (onAddDailyHealthLog) {
      onAddDailyHealthLog({
        waterLiters: Number(water) || 0,
        sleepHours: Number(sleep) || 0,
        workoutMinutes: latestWellness?.workoutMinutes || 0,
        mood,
        date: new Date().toISOString().split('T')[0],
      });
    }
    setWater('');
    setSleep('');
    setShowLogModal(false);
  };

  const handleSaveWeight = (e) => {
    e.preventDefault();
    if (onAddWeightLog && weightInput) {
      onAddWeightLog(Number(weightInput));
    }
    setShowLogModal(false);
  };

  return (
    <div className="space-y-5 pb-10 max-w-5xl mx-auto">
      {/* 1. Header */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 rounded-2xl p-4 sm:p-5 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-3 transition-colors">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-rose-50 dark:bg-rose-950/40 text-rose-600 dark:text-rose-400 flex items-center justify-center font-bold">
            <Activity className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">Health & Wellness</h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">Log workouts, weight metrics, and daily recovery.</p>
          </div>
        </div>

        <button
          onClick={() => {
            setActiveLogTab('workout');
            setShowLogModal(true);
          }}
          className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-semibold text-xs transition-colors shadow-2xs self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Log Entry</span>
        </button>
      </div>

      {/* 2. Top Summary Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
        {/* Weight Card */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 p-4 rounded-2xl shadow-2xs space-y-1 transition-colors">
          <div className="flex items-center justify-between text-slate-400 dark:text-slate-500">
            <span className="text-[11px] font-bold uppercase tracking-wider">Body Weight</span>
            <Scale className="w-4 h-4 text-slate-400 dark:text-slate-500" />
          </div>
          <div className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-slate-100">
            {currentWeight ? `${currentWeight} kg` : 'Not set'}
          </div>
          <div className="text-xs text-slate-500 dark:text-slate-400 font-medium">
            {targetWeight ? `Target: ${targetWeight} kg` : 'Click Log to record weight'}
          </div>
        </div>

        {/* Workouts Card */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 p-4 rounded-2xl shadow-2xs space-y-1 transition-colors">
          <div className="flex items-center justify-between text-slate-400 dark:text-slate-500">
            <span className="text-[11px] font-bold uppercase tracking-wider">Workouts Logged</span>
            <Dumbbell className="w-4 h-4 text-slate-400 dark:text-slate-500" />
          </div>
          <div className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-slate-100">
            {activities.length} {activities.length === 1 ? 'Session' : 'Sessions'}
          </div>
          <div className="text-xs text-slate-500 dark:text-slate-400 font-medium">
            {activities.length > 0 ? 'Active logs recorded' : 'No workouts logged yet'}
          </div>
        </div>

        {/* Daily Recovery */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 p-4 rounded-2xl shadow-2xs space-y-1 transition-colors">
          <div className="flex items-center justify-between text-slate-400 dark:text-slate-500">
            <span className="text-[11px] font-bold uppercase tracking-wider">Daily Hydration & Rest</span>
            <Droplets className="w-4 h-4 text-blue-500" />
          </div>
          <div className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-slate-100">
            {latestWellness ? `${latestWellness.waterLiters || 0}L • ${latestWellness.sleepHours || 0}h` : '0L • 0h'}
          </div>
          <div className="text-xs text-slate-500 dark:text-slate-400 font-medium">
            {latestWellness ? `Mood: ${latestWellness.mood || 'good'}` : 'Log daily wellness below'}
          </div>
        </div>
      </div>

      {/* 3. Main Grid: WORKOUTS & WELLNESS */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Left 2 Columns: WORKOUTS & ACTIVITIES */}
        <div className="lg:col-span-2 space-y-5">
          <div className="bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 rounded-2xl p-4 sm:p-5 shadow-2xs space-y-3.5 transition-colors">
            <div className="flex items-center justify-between pb-2.5 border-b border-slate-100 dark:border-slate-800">
              <h3 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-slate-100 uppercase tracking-wider">
                Workout Activity Logs
              </h3>
              <button
                onClick={() => {
                  setActiveLogTab('workout');
                  setShowLogModal(true);
                }}
                className="text-xs font-semibold text-rose-600 dark:text-rose-400 hover:underline"
              >
                + Log Workout
              </button>
            </div>

            {activities.length === 0 ? (
              <div className="py-8 text-center text-xs text-slate-400 dark:text-slate-500 border border-dashed border-slate-200 dark:border-slate-800 rounded-xl">
                No workouts logged yet. Click "+ Log Workout" to add your training sessions.
              </div>
            ) : (
              <div className="space-y-2">
                {activities.map((act) => (
                  <div
                    key={act.id}
                    className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-700/60 text-xs transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-rose-100 dark:bg-rose-950/60 text-rose-600 dark:text-rose-400 flex items-center justify-center font-bold">
                        <Dumbbell className="w-4 h-4" />
                      </div>
                      <div>
                        <span className="font-bold text-slate-900 dark:text-slate-100">{act.title || act.name || 'Workout'}</span>
                        <span className="text-[11px] text-slate-500 dark:text-slate-400 block">
                          {act.type || 'Exercise'} {act.distance ? `• ${act.distance}` : ''} {act.durationMinutes ? `• ${act.durationMinutes} mins` : ''} {act.caloriesBurned ? `• ${act.caloriesBurned} kcal` : ''}
                        </span>
                      </div>
                    </div>
                    <span className="text-[11px] text-slate-400 dark:text-slate-500">
                      {act.date || 'Recent'}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right 1 Column: DAILY WELLNESS */}
        <div className="space-y-5">
          <div className="bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 rounded-2xl p-4 sm:p-5 shadow-2xs space-y-3.5 transition-colors">
            <div className="flex items-center justify-between pb-2.5 border-b border-slate-100 dark:border-slate-800">
              <h3 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-slate-100 uppercase tracking-wider">
                Daily Wellness
              </h3>
              <button
                onClick={() => {
                  setActiveLogTab('wellness');
                  setShowLogModal(true);
                }}
                className="text-xs font-semibold text-rose-600 dark:text-rose-400 hover:underline"
              >
                Log Today
              </button>
            </div>

            <div className="space-y-2.5">
              <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 text-xs">
                <div className="flex items-center gap-2.5">
                  <Moon className="w-4 h-4 text-indigo-500 dark:text-indigo-400" />
                  <span className="font-semibold text-slate-700 dark:text-slate-300">Sleep</span>
                </div>
                <span className="font-bold text-slate-900 dark:text-slate-100">
                  {latestWellness?.sleepHours ? `${latestWellness.sleepHours} Hours` : '—'}
                </span>
              </div>

              <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 text-xs">
                <div className="flex items-center gap-2.5">
                  <Droplets className="w-4 h-4 text-blue-500 dark:text-blue-400" />
                  <span className="font-semibold text-slate-700 dark:text-slate-300">Water</span>
                </div>
                <span className="font-bold text-slate-900 dark:text-slate-100">
                  {latestWellness?.waterLiters ? `${latestWellness.waterLiters} Liters` : '—'}
                </span>
              </div>

              <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 text-xs">
                <div className="flex items-center gap-2.5">
                  <Smile className="w-4 h-4 text-emerald-500 dark:text-emerald-400" />
                  <span className="font-semibold text-slate-700 dark:text-slate-300">Mood</span>
                </div>
                <span className="font-bold text-slate-900 dark:text-slate-100 capitalize">
                  {latestWellness?.mood || '—'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* UNIFIED LOG HEALTH MODAL */}
      {showLogModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 rounded-2xl max-w-md w-full p-5 sm:p-6 space-y-4 shadow-xl border border-slate-200 dark:border-slate-800 transition-colors text-xs">
            <div className="flex items-center justify-between pb-2 border-b border-slate-100 dark:border-slate-800">
              <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">Log Health Entry</h3>
              <div className="flex bg-slate-100 dark:bg-slate-800 p-0.5 rounded-lg text-xs font-semibold">
                <button
                  type="button"
                  onClick={() => setActiveLogTab('workout')}
                  className={`px-2.5 py-1 rounded-md transition-all ${
                    activeLogTab === 'workout' ? 'bg-white dark:bg-slate-700 shadow-2xs text-slate-900 dark:text-white' : 'text-slate-500 dark:text-slate-400'
                  }`}
                >
                  Workout
                </button>
                <button
                  type="button"
                  onClick={() => setActiveLogTab('wellness')}
                  className={`px-2.5 py-1 rounded-md transition-all ${
                    activeLogTab === 'wellness' ? 'bg-white dark:bg-slate-700 shadow-2xs text-slate-900 dark:text-white' : 'text-slate-500 dark:text-slate-400'
                  }`}
                >
                  Wellness
                </button>
                <button
                  type="button"
                  onClick={() => setActiveLogTab('weight')}
                  className={`px-2.5 py-1 rounded-md transition-all ${
                    activeLogTab === 'weight' ? 'bg-white dark:bg-slate-700 shadow-2xs text-slate-900 dark:text-white' : 'text-slate-500 dark:text-slate-400'
                  }`}
                >
                  Weight
                </button>
              </div>
            </div>

            {/* WORKOUT FORM */}
            {activeLogTab === 'workout' && (
              <form onSubmit={handleSaveWorkout} className="space-y-3">
                <div>
                  <label className="font-semibold text-slate-700 dark:text-slate-300 block mb-1">Workout Title</label>
                  <input
                    type="text"
                    required
                    value={workoutTitle}
                    onChange={(e) => setWorkoutTitle(e.target.value)}
                    placeholder="e.g. 5km Morning Run / Chest & Core"
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100"
                  />
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="font-semibold text-slate-700 dark:text-slate-300 block mb-1">Activity Type</label>
                    <select
                      value={workoutType}
                      onChange={(e) => setWorkoutType(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100"
                    >
                      <option value="Run">Run</option>
                      <option value="Gym">Gym / Weights</option>
                      <option value="Cycling">Cycling</option>
                      <option value="Walk">Walk</option>
                      <option value="HIIT">HIIT / Cardio</option>
                      <option value="Swimming">Swimming</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                  <div>
                    <label className="font-semibold text-slate-700 dark:text-slate-300 block mb-1">Duration (Mins)</label>
                    <input
                      type="number"
                      min="1"
                      value={workoutDuration}
                      onChange={(e) => setWorkoutDuration(e.target.value)}
                      placeholder="30"
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="font-semibold text-slate-700 dark:text-slate-300 block mb-1">Distance (km)</label>
                    <input
                      type="number"
                      step="0.1"
                      value={workoutDistance}
                      onChange={(e) => setWorkoutDistance(e.target.value)}
                      placeholder="0.0"
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100"
                    />
                  </div>
                  <div>
                    <label className="font-semibold text-slate-700 dark:text-slate-300 block mb-1">Calories Burned</label>
                    <input
                      type="number"
                      value={workoutCalories}
                      onChange={(e) => setWorkoutCalories(e.target.value)}
                      placeholder="250"
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100"
                    />
                  </div>
                </div>

                <div className="flex justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setShowLogModal(false)}
                    className="px-3.5 py-2 rounded-xl text-slate-600 dark:text-slate-400 font-semibold hover:bg-slate-100 dark:hover:bg-slate-800"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-xl bg-slate-900 dark:bg-rose-600 hover:bg-slate-800 dark:hover:bg-rose-500 text-white font-semibold shadow-xs"
                  >
                    Save Workout
                  </button>
                </div>
              </form>
            )}

            {/* WELLNESS FORM */}
            {activeLogTab === 'wellness' && (
              <form onSubmit={handleSaveWellness} className="space-y-3">
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="font-semibold text-slate-700 dark:text-slate-300 block mb-1">Water (L)</label>
                    <input
                      type="number"
                      step="0.1"
                      value={water}
                      onChange={(e) => setWater(e.target.value)}
                      placeholder="2.5"
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100"
                    />
                  </div>
                  <div>
                    <label className="font-semibold text-slate-700 dark:text-slate-300 block mb-1">Sleep (Hours)</label>
                    <input
                      type="number"
                      step="0.1"
                      value={sleep}
                      onChange={(e) => setSleep(e.target.value)}
                      placeholder="7.5"
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100"
                    />
                  </div>
                </div>
                <div>
                  <label className="font-semibold text-slate-700 dark:text-slate-300 block mb-1">Mood</label>
                  <select
                    value={mood}
                    onChange={(e) => setMood(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100"
                  >
                    <option value="great">Great</option>
                    <option value="good">Good</option>
                    <option value="neutral">Neutral</option>
                    <option value="tired">Tired</option>
                  </select>
                </div>
                <div className="flex justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setShowLogModal(false)}
                    className="px-3.5 py-2 rounded-xl text-slate-600 dark:text-slate-400 font-semibold hover:bg-slate-100 dark:hover:bg-slate-800"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-xl bg-slate-900 dark:bg-rose-600 hover:bg-slate-800 dark:hover:bg-rose-500 text-white font-semibold shadow-xs"
                  >
                    Save Wellness
                  </button>
                </div>
              </form>
            )}

            {/* WEIGHT FORM */}
            {activeLogTab === 'weight' && (
              <form onSubmit={handleSaveWeight} className="space-y-3">
                <div>
                  <label className="font-semibold text-slate-700 dark:text-slate-300 block mb-1">Current Weight (kg)</label>
                  <input
                    type="number"
                    step="0.1"
                    required
                    value={weightInput}
                    onChange={(e) => setWeightInput(e.target.value)}
                    placeholder="70.0"
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 text-base font-bold"
                  />
                </div>
                <div className="flex justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setShowLogModal(false)}
                    className="px-3.5 py-2 rounded-xl text-slate-600 dark:text-slate-400 font-semibold hover:bg-slate-100 dark:hover:bg-slate-800"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-xl bg-slate-900 dark:bg-rose-600 hover:bg-slate-800 dark:hover:bg-rose-500 text-white font-semibold shadow-xs"
                  >
                    Log Weight
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
