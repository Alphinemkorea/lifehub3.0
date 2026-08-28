import React, { useState, useEffect } from 'react';
import {
  Sparkles,
  ArrowRight,
  ArrowLeft,
  Check,
  CheckCircle2,
  Code2,
  DollarSign,
  Heart,
  Target,
  Briefcase,
  BookOpen,
  Calendar,
  Zap,
  Users,
  UserPlus,
  LogIn,
  Sliders,
  Shield,
  Loader2,
  Flame,
  Globe,
  Plus,
  Lock,
  UserCheck,
  Smile,
  Activity,
  Laptop
} from 'lucide-react';
import { LifeHubLogo } from './LifeHubLogo.jsx';
import { getUserRegistry, createNewUserAccount, setActiveUserId } from '../utils/storage.js';

export const OnboardingFlow = ({
  isOpen,
  onComplete,
  currentUser,
  onSwitchUser,
  initialStep = 'splash', // 'splash' | 'auth' | 'details' | 'pillars' | 'loading'
}) => {
  const [step, setStep] = useState(initialStep); // 'splash' | 'auth' | 'details' | 'pillars' | 'loading'
  const [authMode, setAuthMode] = useState('register'); // 'register' | 'login'
  
  // Existing users list for multi-tenant switching
  const [existingUsers, setExistingUsers] = useState(() => getUserRegistry());

  // Registration & Credentials state
  const [name, setName] = useState(currentUser?.name || '');
  const [email, setEmail] = useState(currentUser?.email || '');
  const [password, setPassword] = useState('');
  const [avatarIndex, setAvatarIndex] = useState(0);
  const [role, setRole] = useState(currentUser?.role || 'Student & Software Builder');
  const [currencySymbol, setCurrencySymbol] = useState(currentUser?.currencySymbol || 'KSh');
  const [workRhythm, setWorkRhythm] = useState('Deep Work Sprinter');

  // Selected Pillars / What user wants help with
  const [selectedPillars, setSelectedPillars] = useState([
    'education',
    'finance',
    'health',
    'goals',
    'career',
    'social',
    'calendar',
    'ai',
  ]);
  const [primaryFocus, setPrimaryFocus] = useState('education');

  // Dynamic Loading Screen State
  const [loadingProgress, setLoadingProgress] = useState(0);
  const [loadingStepText, setLoadingStepText] = useState('Configuring your personal workspace...');

  const avatarOptions = ['⚡', '🚀', '💻', '🎯', '🌿', '🦁', '⭐', '🔥'];

  // Reset or refresh existing users on step change
  useEffect(() => {
    setExistingUsers(getUserRegistry());
  }, [step]);

  // Pillar options for customization
  const pillarOptions = [
    {
      id: 'education',
      title: 'Software Engineering & Academics',
      description: 'Track coursework, assignments, GitHub dev streaks, and software portfolio projects.',
      icon: Code2,
      color: 'text-indigo-500 bg-indigo-50 dark:bg-indigo-950/50 border-indigo-200 dark:border-indigo-800',
    },
    {
      id: 'finance',
      title: 'Personal Finance & Wealth',
      description: 'Account balances, income & expense logs, savings milestone pacing, and budget tracking.',
      icon: DollarSign,
      color: 'text-emerald-500 bg-emerald-50 dark:bg-emerald-950/50 border-emerald-200 dark:border-emerald-800',
    },
    {
      id: 'health',
      title: 'Health, Fitness & Wellness',
      description: 'Workout logging, hydration counter, sleep metrics, bodyweight, and daily energy.',
      icon: Heart,
      color: 'text-rose-500 bg-rose-50 dark:bg-rose-950/50 border-rose-200 dark:border-rose-800',
    },
    {
      id: 'goals',
      title: 'Goals, Habits & Tasks',
      description: 'Daily habit streaks, priority task boards, and incremental progress on key life goals.',
      icon: Target,
      color: 'text-amber-500 bg-amber-50 dark:bg-amber-950/50 border-amber-200 dark:border-amber-800',
    },
    {
      id: 'career',
      title: 'Career & Professional Growth',
      description: 'Job application pipeline, recruiter CRM, mentor contacts, and technical skill matrix.',
      icon: Briefcase,
      color: 'text-blue-500 bg-blue-50 dark:bg-blue-950/50 border-blue-200 dark:border-blue-800',
    },
    {
      id: 'social',
      title: 'Journal & Inner Circle',
      description: 'Daily reflections, mood scoring, friend check-in cadences, and memory spaces.',
      icon: BookOpen,
      color: 'text-pink-500 bg-pink-50 dark:bg-pink-950/50 border-pink-200 dark:border-pink-800',
    },
    {
      id: 'calendar',
      title: 'Schedule & Calendar',
      description: 'Coordinate university lectures, deadlines, workout routines, and social events.',
      icon: Calendar,
      color: 'text-teal-500 bg-teal-50 dark:bg-teal-950/50 border-teal-200 dark:border-teal-800',
    },
    {
      id: 'ai',
      title: 'AI Life Coach & Advisor',
      description: 'Cross-pillar pattern correlation, proactive daily schedules, and actionable advice.',
      icon: Zap,
      color: 'text-purple-500 bg-purple-50 dark:bg-purple-950/50 border-purple-200 dark:border-purple-800',
    },
  ];

  const rolePresets = [
    'Student & Software Builder',
    'Software Engineer / Developer',
    'Founder & Tech Entrepreneur',
    'Financial Analyst / Investor',
    'Athlete / Fitness Enthusiast',
    'Product & Design Creative',
    'General Life Optimizer',
  ];

  const handleTogglePillar = (id) => {
    setSelectedPillars((prev) => {
      if (prev.includes(id)) {
        if (prev.length <= 1) return prev; // Keep at least one
        const updated = prev.filter((p) => p !== id);
        if (primaryFocus === id) {
          setPrimaryFocus(updated[0] || 'goals');
        }
        return updated;
      } else {
        return [...prev, id];
      }
    });
  };

  // Start the adaptive tailoring sequence
  const startAdaptiveCustomization = () => {
    setStep('loading');
    setLoadingProgress(10);
    setLoadingStepText(`Provisioning private life partition for ${name || 'User'}...`);

    setTimeout(() => {
      setLoadingProgress(35);
      setLoadingStepText(`Activating ${selectedPillars.length} modular pillars (${selectedPillars.slice(0, 3).join(', ')})...`);
    }, 600);

    setTimeout(() => {
      setLoadingProgress(65);
      setLoadingStepText(`Configuring currency standard to ${currencySymbol} & optimizing ${primaryFocus} priority...`);
    }, 1300);

    setTimeout(() => {
      setLoadingProgress(90);
      setLoadingStepText(`Calibrating AI Assistant and tailoring dashboard layout...`);
    }, 2000);

    setTimeout(() => {
      setLoadingProgress(100);
      setLoadingStepText('Workspace customized! Launching LifeHub...');
      
      // Create user account & partitioned workspace
      const result = createNewUserAccount({
        name: name || 'Alex',
        email: email || `${(name || 'user').toLowerCase().replace(/\s+/g, '')}@lifehub.local`,
        role: role,
        currencySymbol: currencySymbol,
        enabledModules: selectedPillars,
        primaryFocus: primaryFocus,
      });

      setTimeout(() => {
        if (onComplete) {
          onComplete(result.user, result.data);
        }
      }, 500);
    }, 2700);
  };

  const handleSelectExistingUser = (userId) => {
    setStep('loading');
    setLoadingProgress(25);
    setLoadingStepText('Switching private workspace...');
    
    setTimeout(() => {
      setLoadingProgress(70);
      setLoadingStepText('Loading tailored user dashboard...');
    }, 400);

    setTimeout(() => {
      setLoadingProgress(100);
      setActiveUserId(userId);
      if (onSwitchUser) {
        onSwitchUser(userId);
      }
      setTimeout(() => {
        if (onComplete) onComplete();
      }, 300);
    }, 900);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 overflow-y-auto select-none">
      <div className="bg-white dark:bg-slate-900 rounded-3xl max-w-2xl w-full shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden relative transition-all duration-300">
        
        {/* ========================================================================= */}
        {/* 1. SPLASH SCREEN */}
        {/* ========================================================================= */}
        {step === 'splash' && (
          <div className="p-6 sm:p-10 text-center space-y-6 animate-in fade-in zoom-in-95 duration-300">
            {/* Majestic Glow & Logo */}
            <div className="py-4 flex flex-col items-center justify-center">
              <div className="relative mb-4">
                <div className="absolute inset-0 rounded-full bg-sky-500/20 dark:bg-sky-400/20 blur-xl scale-125 animate-pulse" />
                <div className="relative p-4 rounded-3xl bg-slate-900 border border-sky-500/30 shadow-2xl flex items-center justify-center">
                  <LifeHubLogo size="xl" showText={false} />
                </div>
              </div>

              <div className="space-y-2 max-w-lg mx-auto">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sky-50 dark:bg-sky-950/60 border border-sky-200 dark:border-sky-800 text-sky-700 dark:text-sky-300 text-xs font-bold tracking-wider uppercase">
                  <Sparkles className="w-3.5 h-3.5 text-sky-500" />
                  <span>Personal Life Operating System</span>
                </div>
                <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                  Your Life, <span className="bg-linear-to-r from-sky-500 to-blue-600 bg-clip-text text-transparent">Organized & Tailored</span>
                </h1>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  Unified physical health, personal finance, software engineering curriculum, strategic goals, and private memories—dynamically customized for every user.
                </p>
              </div>
            </div>

            {/* Actions */}
            <div className="space-y-3 max-w-md mx-auto pt-2">
              <button
                onClick={() => {
                  setAuthMode('register');
                  setStep('auth');
                }}
                className="w-full py-3.5 px-6 rounded-2xl bg-linear-to-r from-sky-600 to-blue-600 hover:from-sky-500 hover:to-blue-500 text-white font-bold text-sm shadow-lg shadow-sky-500/25 flex items-center justify-center gap-2 transition-all active:scale-98 cursor-pointer"
              >
                <span>Get Started — Setup Account</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <div className="flex items-center justify-center gap-4 text-xs font-semibold text-slate-500 dark:text-slate-400 pt-1">
                <button
                  onClick={() => {
                    setAuthMode('login');
                    setStep('auth');
                  }}
                  className="hover:text-sky-600 dark:hover:text-sky-400 transition-colors flex items-center gap-1 cursor-pointer"
                >
                  <LogIn className="w-3.5 h-3.5" />
                  <span>Sign In / Multi-User Switcher</span>
                </button>
                {existingUsers.length > 0 && (
                  <>
                    <span>•</span>
                    <button
                      onClick={() => handleSelectExistingUser(existingUsers[0]?.id || 'usr_me')}
                      className="text-slate-700 dark:text-slate-300 hover:underline cursor-pointer"
                    >
                      Quick Open as {existingUsers[0]?.name || 'Alex'}
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>
        )}

        {/* ========================================================================= */}
        {/* 2. LOGIN / SIGN UP PAGE (MULTI-USER SWITCHER & AUTH) */}
        {/* ========================================================================= */}
        {step === 'auth' && (
          <div className="p-6 sm:p-8 space-y-5 animate-in fade-in duration-200">
            {/* Header */}
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-center">
                  <LifeHubLogo size="xs" showText={false} />
                </div>
                <div>
                  <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                    {authMode === 'register' ? 'Create Your Account' : 'Welcome Back — Sign In'}
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {authMode === 'register'
                      ? 'Set up your credentials to create your personal partition'
                      : 'Choose an active workspace profile or log in'}
                  </p>
                </div>
              </div>
              <button
                onClick={() => setStep('splash')}
                className="p-1.5 rounded-xl text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
            </div>

            {/* Mode Switcher Tabs */}
            <div className="flex p-1 bg-slate-100 dark:bg-slate-800 rounded-xl">
              <button
                type="button"
                onClick={() => setAuthMode('register')}
                className={`flex-1 py-2 text-xs font-bold rounded-lg flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                  authMode === 'register'
                    ? 'bg-white dark:bg-slate-700 text-sky-600 dark:text-sky-300 shadow-xs'
                    : 'text-slate-500 dark:text-slate-400 hover:text-slate-900'
                }`}
              >
                <UserPlus className="w-3.5 h-3.5" />
                <span>Create Account / New Space</span>
              </button>
              <button
                type="button"
                onClick={() => setAuthMode('login')}
                className={`flex-1 py-2 text-xs font-bold rounded-lg flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                  authMode === 'login'
                    ? 'bg-white dark:bg-slate-700 text-sky-600 dark:text-sky-300 shadow-xs'
                    : 'text-slate-500 dark:text-slate-400 hover:text-slate-900'
                }`}
              >
                <LogIn className="w-3.5 h-3.5" />
                <span>Existing Workspaces ({existingUsers.length})</span>
              </button>
            </div>

            {/* TAB A: CREATE ACCOUNT / SIGN UP */}
            {authMode === 'register' && (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!email.trim()) return;
                  setStep('details');
                }}
                className="space-y-4 text-xs"
              >
                {/* Avatar Selection */}
                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1.5">
                    Choose Your Avatar Icon
                  </label>
                  <div className="flex items-center gap-2 overflow-x-auto pb-1">
                    {avatarOptions.map((icon, idx) => (
                      <button
                        type="button"
                        key={idx}
                        onClick={() => setAvatarIndex(idx)}
                        className={`w-10 h-10 rounded-xl text-lg flex items-center justify-center transition-all cursor-pointer ${
                          avatarIndex === idx
                            ? 'bg-sky-600 text-white scale-110 shadow-md ring-2 ring-sky-400 ring-offset-2 dark:ring-offset-slate-900'
                            : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                        }`}
                      >
                        {icon}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">
                      Account Email / ID <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="e.g. alex@lifehub.local"
                      className="w-full px-3.5 py-2.5 border border-slate-200 dark:border-slate-700 rounded-xl bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-hidden focus:ring-2 focus:ring-sky-500 text-xs"
                    />
                  </div>

                  <div>
                    <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">
                      Workspace PIN / Password
                    </label>
                    <input
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="•••••••• (Optional for local)"
                      className="w-full px-3.5 py-2.5 border border-slate-200 dark:border-slate-700 rounded-xl bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-hidden focus:ring-2 focus:ring-sky-500 text-xs"
                    />
                  </div>
                </div>

                <div className="p-3 bg-sky-50 dark:bg-sky-950/30 rounded-xl border border-sky-200 dark:border-sky-900/50 flex items-center gap-2 text-sky-800 dark:text-sky-300 text-[11px]">
                  <Shield className="w-4 h-4 shrink-0 text-sky-600" />
                  <span>Your space is encrypted locally on your device with multi-tenant data partitioning.</span>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-slate-100 dark:border-slate-800">
                  <button
                    type="button"
                    onClick={() => setStep('splash')}
                    className="px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                  >
                    Back
                  </button>

                  <button
                    type="submit"
                    className="px-6 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-500 text-white font-bold text-xs flex items-center gap-2 shadow-md transition-all active:scale-98 cursor-pointer"
                  >
                    <span>Continue to Personal Details</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </form>
            )}

            {/* TAB B: SIGN IN / EXISTING MULTI-USER WORKSPACES */}
            {authMode === 'login' && (
              <div className="space-y-4 text-xs">
                <div className="space-y-2">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Saved Workspace Accounts
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-h-56 overflow-y-auto pr-1">
                    {existingUsers.map((u) => {
                      const isActive = currentUser?.id === u.id;
                      return (
                        <div
                          key={u.id}
                          onClick={() => handleSelectExistingUser(u.id)}
                          className={`p-3 rounded-2xl border transition-all cursor-pointer flex items-center justify-between gap-2.5 group ${
                            isActive
                              ? 'border-sky-500 bg-sky-50/50 dark:bg-sky-950/30'
                              : 'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-850 hover:border-slate-300 dark:hover:border-slate-700 hover:bg-white dark:hover:bg-slate-800'
                          }`}
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            <div className="w-9 h-9 rounded-xl bg-linear-to-br from-sky-500 to-blue-600 text-white font-bold flex items-center justify-center text-xs shrink-0">
                              {u.name?.charAt(0) || 'U'}
                            </div>
                            <div className="min-w-0">
                              <div className="font-bold text-xs text-slate-900 dark:text-white truncate flex items-center gap-1">
                                <span>{u.name}</span>
                                {isActive && (
                                  <span className="text-[9px] bg-sky-100 dark:bg-sky-900 text-sky-700 dark:text-sky-300 px-1 py-0.2 rounded-md font-semibold">
                                    Active
                                  </span>
                                )}
                              </div>
                              <p className="text-[10px] text-slate-500 dark:text-slate-400 truncate">{u.role || u.email}</p>
                            </div>
                          </div>
                          <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-sky-500 group-hover:translate-x-0.5 transition-all shrink-0" />
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-slate-100 dark:border-slate-800">
                  <button
                    type="button"
                    onClick={() => setStep('splash')}
                    className="px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                  >
                    Back
                  </button>

                  <button
                    type="button"
                    onClick={() => setAuthMode('register')}
                    className="px-5 py-2 rounded-xl bg-slate-900 dark:bg-sky-600 hover:bg-slate-800 dark:hover:bg-sky-500 text-white text-xs font-bold flex items-center gap-1.5 transition-all shadow-md cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Create New Workspace</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* ========================================================================= */}
        {/* 3. PERSONAL DETAILS PAGE */}
        {/* ========================================================================= */}
        {step === 'details' && (
          <div className="p-6 sm:p-8 space-y-5 animate-in fade-in duration-200">
            {/* Header & Step Indicator */}
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
              <div>
                <div className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-sky-600 dark:text-sky-400 mb-0.5">
                  <span>Step 1 of 2</span>
                  <span>•</span>
                  <span>Personal Identity</span>
                </div>
                <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">Tell us about yourself</h2>
              </div>
              <LifeHubLogo size="xs" showText={false} />
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!name.trim()) return;
                setStep('pillars');
              }}
              className="space-y-4 text-xs"
            >
              {/* Name & Email */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">
                    Your Full Name / Nickname <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Alex"
                    className="w-full px-3.5 py-2.5 border border-slate-200 dark:border-slate-700 rounded-xl bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-hidden focus:ring-2 focus:ring-sky-500 text-xs"
                  />
                </div>

                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">
                    Email Address
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="e.g. alex@example.com"
                    className="w-full px-3.5 py-2.5 border border-slate-200 dark:border-slate-700 rounded-xl bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-hidden focus:ring-2 focus:ring-sky-500 text-xs"
                  />
                </div>
              </div>

              {/* Primary Role / Identity */}
              <div>
                <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">
                  Primary Role or Life Focus
                </label>
                <div className="flex flex-wrap gap-1.5 mb-2">
                  {rolePresets.map((r) => (
                    <button
                      type="button"
                      key={r}
                      onClick={() => setRole(r)}
                      className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-colors cursor-pointer ${
                        role === r
                          ? 'bg-sky-600 text-white'
                          : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                      }`}
                    >
                      {r}
                    </button>
                  ))}
                </div>
                <input
                  type="text"
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  placeholder="Or type custom role..."
                  className="w-full px-3.5 py-2 border border-slate-200 dark:border-slate-700 rounded-xl bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-hidden focus:ring-2 focus:ring-sky-500 text-xs"
                />
              </div>

              {/* Currency & Work Rhythm */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">
                    Standard Currency
                  </label>
                  <select
                    value={currencySymbol}
                    onChange={(e) => setCurrencySymbol(e.target.value)}
                    className="w-full px-3 py-2.5 border border-slate-200 dark:border-slate-700 rounded-xl bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white font-semibold focus:outline-hidden text-xs"
                  >
                    <option value="KSh">KSh — Kenyan Shilling (KES)</option>
                    <option value="$">$ — US Dollar (USD)</option>
                    <option value="€">€ — Euro (EUR)</option>
                    <option value="£">£ — British Pound (GBP)</option>
                    <option value="¥">¥ — Japanese Yen (JPY)</option>
                  </select>
                </div>

                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">
                    Focus Style / Rhythm
                  </label>
                  <select
                    value={workRhythm}
                    onChange={(e) => setWorkRhythm(e.target.value)}
                    className="w-full px-3 py-2.5 border border-slate-200 dark:border-slate-700 rounded-xl bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white font-semibold focus:outline-hidden text-xs"
                  >
                    <option value="Deep Work Sprinter">Deep Work Sprinter (90-min blocks)</option>
                    <option value="Balanced Steady Pacer">Balanced Steady Pacer (Balanced)</option>
                    <option value="Night Owl Hacker">Night Owl Hacker (High velocity)</option>
                    <option value="Early Bird Achiever">Early Bird Achiever (Morning focus)</option>
                  </select>
                </div>
              </div>

              {/* Navigation buttons */}
              <div className="flex items-center justify-between pt-4 border-t border-slate-100 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => setStep('auth')}
                  className="px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                >
                  Back
                </button>

                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-500 text-white font-bold text-xs flex items-center gap-2 shadow-md transition-all active:scale-98 cursor-pointer"
                >
                  <span>Next: Choose Your Pillars</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </form>
          </div>
        )}

        {/* ========================================================================= */}
        {/* 4. WHAT THE USER WANTS THE APP TO DO OR HELP IN HIS LIFE (PILLARS) */}
        {/* ========================================================================= */}
        {step === 'pillars' && (
          <div className="p-5 sm:p-7 space-y-4 animate-in fade-in duration-200">
            {/* Header */}
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
              <div>
                <div className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-sky-600 dark:text-sky-400 mb-0.5">
                  <span>Step 2 of 2</span>
                  <span>•</span>
                  <span>Modular Adaptation</span>
                </div>
                <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                  What do you want LifeHub to help with in your life?
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Select the core domains to activate in your workspace. You can change these anytime.
                </p>
              </div>
              <LifeHubLogo size="xs" showText={false} />
            </div>

            {/* Pillars Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-h-[48vh] overflow-y-auto pr-1">
              {pillarOptions.map((opt) => {
                const Icon = opt.icon;
                const isSelected = selectedPillars.includes(opt.id);
                const isPrimary = primaryFocus === opt.id;

                return (
                  <div
                    key={opt.id}
                    onClick={() => handleTogglePillar(opt.id)}
                    className={`p-3 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between gap-2 relative group ${
                      isSelected
                        ? 'border-sky-500/80 bg-sky-50/40 dark:bg-sky-950/20 shadow-2xs'
                        : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-850 opacity-60 hover:opacity-100 hover:border-slate-300 dark:hover:border-slate-700'
                    }`}
                  >
                    <div className="flex items-start gap-2.5">
                      <div className={`w-8 h-8 rounded-xl flex items-center justify-center border shrink-0 ${opt.color}`}>
                        <Icon className="w-4 h-4" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-1">
                          <h4 className="font-bold text-xs text-slate-900 dark:text-white leading-tight truncate">
                            {opt.title}
                          </h4>
                          <div
                            className={`w-4 h-4 rounded-md flex items-center justify-center border shrink-0 ${
                              isSelected
                                ? 'bg-sky-600 border-sky-600 text-white'
                                : 'border-slate-300 dark:border-slate-600 bg-transparent'
                            }`}
                          >
                            {isSelected && <Check className="w-3 h-3 stroke-[3]" />}
                          </div>
                        </div>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 leading-snug">
                          {opt.description}
                        </p>
                      </div>
                    </div>

                    {/* Primary Focus Selector Chip */}
                    {isSelected && (
                      <div className="pt-1.5 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                        <span className="text-[10px] text-slate-400">Pillar Active</span>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setPrimaryFocus(opt.id);
                          }}
                          className={`px-2 py-0.5 rounded-md text-[10px] font-bold transition-all ${
                            isPrimary
                              ? 'bg-amber-500 text-white shadow-2xs'
                              : 'bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
                          }`}
                        >
                          {isPrimary ? '★ Primary Priority' : 'Set as Primary'}
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Footer / Trigger Adaptation */}
            <div className="flex items-center justify-between pt-3 border-t border-slate-100 dark:border-slate-800">
              <button
                type="button"
                onClick={() => setStep('details')}
                className="px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
              >
                Back
              </button>

              <div className="flex items-center gap-3">
                <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 hidden sm:inline">
                  {selectedPillars.length} of {pillarOptions.length} modules selected
                </span>
                <button
                  type="button"
                  onClick={startAdaptiveCustomization}
                  className="px-6 py-2.5 rounded-xl bg-linear-to-r from-sky-600 to-blue-600 hover:from-sky-500 hover:to-blue-500 text-white font-bold text-xs flex items-center gap-2 shadow-lg shadow-sky-500/20 transition-all active:scale-98 cursor-pointer"
                >
                  <span>Build My Personalized LifeHub</span>
                  <Sparkles className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ========================================================================= */}
        {/* 5. ADAPTIVE LOADING SCREEN (APP ADJUSTS ITSELF DYNAMICALLY) */}
        {/* ========================================================================= */}
        {step === 'loading' && (
          <div className="p-8 sm:p-12 text-center space-y-6 animate-in fade-in zoom-in-95 duration-300">
            {/* Spinning Brand Emblem */}
            <div className="relative flex items-center justify-center mx-auto w-20 h-20">
              <div className="absolute inset-0 rounded-full border-4 border-sky-500/20 border-t-sky-500 animate-spin" />
              <div className="w-14 h-14 rounded-2xl bg-slate-900 flex items-center justify-center shadow-xl">
                <LifeHubLogo size="xs" showText={false} />
              </div>
            </div>

            <div className="space-y-2 max-w-md mx-auto">
              <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
                Adapting LifeHub for {name || 'You'}...
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 animate-pulse font-mono">
                {loadingStepText}
              </p>
            </div>

            {/* Custom Progress Bar */}
            <div className="max-w-md mx-auto space-y-1.5">
              <div className="w-full h-2.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden p-0.5">
                <div
                  className="h-full bg-linear-to-r from-sky-500 to-blue-600 rounded-full transition-all duration-300 ease-out shadow-sm"
                  style={{ width: `${loadingProgress}%` }}
                />
              </div>
              <div className="flex justify-between text-[10px] font-bold text-slate-400 px-1">
                <span>Tailoring Modules</span>
                <span>{loadingProgress}%</span>
              </div>
            </div>

            {/* Checklist of configured features */}
            <div className="max-w-sm mx-auto p-3.5 bg-slate-50 dark:bg-slate-800/60 rounded-2xl border border-slate-100 dark:border-slate-700/60 text-left space-y-1.5 text-xs text-slate-600 dark:text-slate-300">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                <span>Isolated Multi-User Partition Ready</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                <span>Currency Set: <b>{currencySymbol}</b></span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                <span>Custom Navigation & Priority: <b>{primaryFocus}</b></span>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
