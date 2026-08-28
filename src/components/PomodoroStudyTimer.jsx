import React, { useState, useEffect, useRef } from 'react';
import {
  Play,
  Pause,
  RotateCcw,
  SkipForward,
  Flame,
  Clock,
  Sparkles,
  Volume2,
  VolumeX,
  BookOpen,
  CheckCircle2,
  Award,
  Zap,
  Coffee
} from 'lucide-react';

export const PomodoroStudyTimer = ({
  courses = [],
  onAddStudySession,
}) => {
  const [mode, setMode] = useState('focus'); // 'focus' | 'shortBreak' | 'longBreak'
  const [timerDuration, setTimerDuration] = useState(25 * 60); // in seconds
  const [timeLeft, setTimeLeft] = useState(25 * 60);
  const [isActive, setIsActive] = useState(false);

  // Selected course & focus topic
  const defaultCourse = courses[0]?.name || 'Computer Science';
  const [selectedCourse, setSelectedCourse] = useState(defaultCourse);
  const [focusTopic, setFocusTopic] = useState('');
  const [completedSessionsCount, setCompletedSessionsCount] = useState(0);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [sessionRating, setSessionRating] = useState(5);
  const [justFinished, setJustFinished] = useState(false);

  // Web Audio ambient synthesizer reference
  const audioCtxRef = useRef(null);
  const noiseNodeRef = useRef(null);

  // Update selected course if courses list changes and no custom course is picked
  useEffect(() => {
    if (courses.length > 0 && !courses.some(c => c.name === selectedCourse)) {
      setSelectedCourse(courses[0].name);
    }
  }, [courses]);

  // Timer Tick Hook
  useEffect(() => {
    let interval = null;
    if (isActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (isActive && timeLeft === 0) {
      handleTimerComplete();
    }
    return () => clearInterval(interval);
  }, [isActive, timeLeft]);

  // Ambient sound synthesis toggle
  const toggleAmbientSound = () => {
    if (soundEnabled) {
      if (audioCtxRef.current) {
        audioCtxRef.current.close();
        audioCtxRef.current = null;
      }
      setSoundEnabled(false);
    } else {
      try {
        const AudioContext = window.AudioContext || window.webkitAudioContext;
        if (!AudioContext) return;
        const ctx = new AudioContext();
        audioCtxRef.current = ctx;

        // Generate gentle pink/brown focus noise
        const bufferSize = ctx.sampleRate * 2;
        const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
        const output = noiseBuffer.getChannelData(0);
        let b0 = 0, b1 = 0, b2 = 0;
        for (let i = 0; i < bufferSize; i++) {
          const white = Math.random() * 2 - 1;
          b0 = 0.99 * b0 + white * 0.05;
          b1 = 0.95 * b1 + white * 0.08;
          b2 = 0.85 * b2 + white * 0.12;
          output[i] = (b0 + b1 + b2) * 0.1;
        }

        const whiteNoise = ctx.createBufferSource();
        whiteNoise.buffer = noiseBuffer;
        whiteNoise.loop = true;

        const gainNode = ctx.createGain();
        gainNode.gain.setValueAtTime(0.04, ctx.currentTime);

        whiteNoise.connect(gainNode);
        gainNode.connect(ctx.destination);
        whiteNoise.start(0);
        noiseNodeRef.current = whiteNoise;

        setSoundEnabled(true);
      } catch (err) {
        console.warn('Audio focus synth not supported in current environment', err);
      }
    }
  };

  const handleTimerComplete = () => {
    setIsActive(false);
    setJustFinished(true);

    // If completed a focus session, automatically log it to Study history
    if (mode === 'focus') {
      const minutesSpent = Math.round(timerDuration / 60);
      if (onAddStudySession) {
        onAddStudySession({
          topic: focusTopic.trim() || `${selectedCourse} Deep Work Sprint`,
          courseName: selectedCourse,
          durationMinutes: minutesSpent,
          rating: sessionRating,
          date: new Date().toISOString().split('T')[0],
        });
      }
      setCompletedSessionsCount((prev) => prev + 1);

      // Auto switch to break
      if ((completedSessionsCount + 1) % 4 === 0) {
        switchMode('longBreak', 15 * 60);
      } else {
        switchMode('shortBreak', 5 * 60);
      }
    } else {
      switchMode('focus', 25 * 60);
    }
  };

  const switchMode = (newMode, durationSec) => {
    setMode(newMode);
    setTimerDuration(durationSec);
    setTimeLeft(durationSec);
    setIsActive(false);
    setJustFinished(false);
  };

  const toggleTimer = () => {
    setIsActive(!isActive);
    setJustFinished(false);
  };

  const resetTimer = () => {
    setIsActive(false);
    setTimeLeft(timerDuration);
    setJustFinished(false);
  };

  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const progressPercent = ((timerDuration - timeLeft) / timerDuration) * 100;
  const radius = 68;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (progressPercent / 100) * circumference;

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 rounded-3xl p-5 sm:p-6 shadow-sm relative overflow-hidden">
      {/* Background Accent glow */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/5 dark:bg-blue-400/5 rounded-full blur-3xl pointer-events-none" />

      {/* Header bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 flex items-center justify-center font-bold shadow-xs">
            <Clock className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
                Deep Work Focus Engine
              </h3>
              <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800">
                Pomodoro
              </span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Active study sprint linked with auto-logging to your Academic Study history
            </p>
          </div>
        </div>

        {/* Ambient Sound & Streak Stats */}
        <div className="flex items-center gap-2 self-start sm:self-auto">
          <button
            onClick={toggleAmbientSound}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold border flex items-center gap-1.5 transition-colors cursor-pointer ${
              soundEnabled
                ? 'bg-blue-50 dark:bg-blue-950/80 border-blue-300 dark:border-blue-700 text-blue-700 dark:text-blue-300'
                : 'bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400'
            }`}
            title="Toggle Focus Pink Noise Ambient Sound"
          >
            {soundEnabled ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
            <span>{soundEnabled ? 'Focus Sound On' : 'Ambient Sound'}</span>
          </button>

          <div className="px-3 py-1.5 rounded-xl bg-amber-50 dark:bg-amber-950/50 border border-amber-200/80 dark:border-amber-800/60 text-amber-700 dark:text-amber-300 text-xs font-bold flex items-center gap-1.5">
            <Flame className="w-3.5 h-3.5 text-amber-500" />
            <span>{completedSessionsCount} Sprints Done</span>
          </div>
        </div>
      </div>

      {/* Main Grid: Timer Controls & Course Selection */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        {/* Left: Interactive Circular Timer */}
        <div className="lg:col-span-6 flex flex-col items-center justify-center p-4 bg-slate-50/70 dark:bg-slate-800/40 rounded-2xl border border-slate-200/70 dark:border-slate-800">
          {/* Mode Switcher Buttons */}
          <div className="flex items-center gap-1 p-1 bg-slate-200/70 dark:bg-slate-800 rounded-xl mb-4 text-xs font-bold">
            <button
              onClick={() => switchMode('focus', 25 * 60)}
              className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                mode === 'focus' && timerDuration === 25 * 60
                  ? 'bg-white dark:bg-slate-700 text-blue-600 dark:text-blue-300 shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
              }`}
            >
              25m Focus
            </button>
            <button
              onClick={() => switchMode('focus', 50 * 60)}
              className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                mode === 'focus' && timerDuration === 50 * 60
                  ? 'bg-white dark:bg-slate-700 text-blue-600 dark:text-blue-300 shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
              }`}
            >
              50m Deep
            </button>
            <button
              onClick={() => switchMode('shortBreak', 5 * 60)}
              className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                mode === 'shortBreak'
                  ? 'bg-white dark:bg-slate-700 text-emerald-600 dark:text-emerald-300 shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
              }`}
            >
              5m Break
            </button>
            <button
              onClick={() => switchMode('longBreak', 15 * 60)}
              className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                mode === 'longBreak'
                  ? 'bg-white dark:bg-slate-700 text-purple-600 dark:text-purple-300 shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
              }`}
            >
              15m Rest
            </button>
          </div>

          {/* SVG Circular Progress & Countdown */}
          <div className="relative w-44 h-44 flex items-center justify-center my-2">
            <svg className="w-full h-full -rotate-90">
              <circle
                cx="88"
                cy="88"
                r={radius}
                className="stroke-slate-200 dark:stroke-slate-700 fill-none"
                strokeWidth="10"
              />
              <circle
                cx="88"
                cy="88"
                r={radius}
                className={`fill-none transition-all duration-300 ${
                  mode === 'focus'
                    ? 'stroke-blue-600 dark:stroke-blue-500'
                    : 'stroke-emerald-500 dark:stroke-emerald-400'
                }`}
                strokeWidth="10"
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                strokeLinecap="round"
              />
            </svg>

            <div className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none">
              <span className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-slate-100 font-mono">
                {formatTime(timeLeft)}
              </span>
              <span className="text-[11px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest mt-1">
                {mode === 'focus' ? 'Deep Work' : 'Rest Recharge'}
              </span>
            </div>
          </div>

          {/* Action Control Buttons */}
          <div className="flex items-center gap-3 mt-4">
            <button
              onClick={resetTimer}
              className="p-2.5 rounded-xl bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-600 transition-colors cursor-pointer"
              title="Reset Timer"
            >
              <RotateCcw className="w-4 h-4" />
            </button>

            <button
              onClick={toggleTimer}
              className={`px-6 py-2.5 rounded-2xl font-bold text-xs shadow-md transition-all flex items-center gap-2 cursor-pointer ${
                isActive
                  ? 'bg-rose-600 hover:bg-rose-500 text-white shadow-rose-600/20'
                  : 'bg-blue-600 hover:bg-blue-500 text-white shadow-blue-600/20'
              }`}
            >
              {isActive ? (
                <>
                  <Pause className="w-4 h-4 fill-current" />
                  <span>Pause Sprint</span>
                </>
              ) : (
                <>
                  <Play className="w-4 h-4 fill-current" />
                  <span>Start Focus Sprint</span>
                </>
              )}
            </button>

            <button
              onClick={() => handleTimerComplete()}
              className="p-2.5 rounded-xl bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-600 transition-colors cursor-pointer"
              title="Skip to next session"
            >
              <SkipForward className="w-4 h-4" />
            </button>
          </div>

          {justFinished && (
            <div className="mt-3 px-3 py-1.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300 text-xs font-bold flex items-center gap-1.5 animate-in fade-in">
              <CheckCircle2 className="w-4 h-4" />
              <span>Sprint completed & saved to Study History!</span>
            </div>
          )}
        </div>

        {/* Right: Course Linking & Focus Sprint Config */}
        <div className="lg:col-span-6 space-y-4">
          <div className="space-y-1">
            <label className="text-[11px] font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wide flex items-center gap-1.5">
              <BookOpen className="w-3.5 h-3.5 text-blue-500" />
              <span>Link Sprint to Academic Course</span>
            </label>
            <select
              value={selectedCourse}
              onChange={(e) => setSelectedCourse(e.target.value)}
              className="w-full px-3.5 py-2.5 text-xs font-bold rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/60 dark:bg-slate-800/80 text-slate-900 dark:text-slate-100 focus:outline-hidden focus:ring-2 focus:ring-blue-500"
            >
              {courses.length > 0 ? (
                courses.map((crs) => (
                  <option key={crs.name} value={crs.name}>
                    {crs.name} ({crs.code || 'CRS'})
                  </option>
                ))
              ) : (
                <option value="Computer Science">Computer Science</option>
              )}
            </select>
          </div>

          <div className="space-y-1">
            <label className="text-[11px] font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wide">
              Sprint Focus Goal / Topic
            </label>
            <input
              type="text"
              value={focusTopic}
              onChange={(e) => setFocusTopic(e.target.value)}
              placeholder="e.g. TCP Handshake Derivation, LeetCode Trees, Problem Set 3..."
              className="w-full px-3.5 py-2.5 text-xs font-semibold rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/60 dark:bg-slate-800/80 text-slate-900 dark:text-slate-100 focus:outline-hidden focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Quick study tips */}
          <div className="p-3.5 rounded-2xl bg-blue-50/50 dark:bg-blue-950/30 border border-blue-200/60 dark:border-blue-900/40 space-y-1.5">
            <div className="flex items-center gap-1.5 text-xs font-bold text-blue-700 dark:text-blue-300">
              <Zap className="w-3.5 h-3.5" />
              <span>Deep Work Protocol</span>
            </div>
            <p className="text-[11px] text-slate-600 dark:text-slate-400 leading-relaxed">
              Eliminate phone notifications during the 25/50m sprint. When the timer chimes, your completed deep-work block is immediately indexed into your study analytics.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
