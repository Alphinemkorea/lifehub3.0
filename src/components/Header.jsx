import React, { useState } from 'react';
import {
  Calendar,
  Sparkles,
  User,
  Sun,
  Moon,
  Command,
  Volume2,
  VolumeX,
  Award,
  Flame
} from 'lucide-react';
import { LifeHubLogo } from './LifeHubLogo.jsx';
import { isAudioMuted, setAudioMuted, playClickSound } from '../utils/audioEffects.js';

export const Header = ({
  user,
  activeTab = 'home',
  theme = 'light',
  onToggleTheme,
  onOpenAI,
  onOpenAuthModal,
  onOpenPortfolioModal,
  onOpenCommandPalette,
  onOpenLifeScore,
  onOpenTrophyCase,
}) => {
  const [soundMuted, setSoundMutedState] = useState(() => isAudioMuted());

  const handleToggleSound = () => {
    const next = !soundMuted;
    setSoundMutedState(next);
    setAudioMuted(next);
    if (!next) playClickSound();
  };

  const currentDate = new Date().toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  });

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 18) return 'Good afternoon';
    return 'Good evening';
  };

  return (
    <header className="sticky top-0 z-30 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-b border-slate-200/80 dark:border-slate-800 px-3 sm:px-6 py-2.5 transition-colors duration-200">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-2 sm:gap-4">
        {/* Left side: LifeHub Logo mark on mobile + Date & Greeting */}
        <div className="flex items-center gap-2.5">
          <div className="md:hidden flex items-center">
            <LifeHubLogo size="xs" showText={false} />
          </div>

          <div>
            <div className="flex items-center gap-1.5 text-[11px] font-medium text-slate-500 dark:text-slate-400">
              <Calendar className="w-3 h-3 text-slate-400 dark:text-slate-500" />
              <span>{currentDate}</span>
            </div>
            <h1 className="text-sm sm:text-base font-bold text-slate-900 dark:text-slate-100 tracking-tight leading-tight">
              {getGreeting()}, {user?.name?.split(' ')[0] || 'Alex'}
            </h1>
          </div>
        </div>

        {/* Right side: Spotlight Search, Sound, Theme Toggle, AI Advisor and Profile Switcher */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          {/* Spotlight Search (⌘K) Trigger */}
          <button
            onClick={onOpenCommandPalette}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200/70 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 text-xs font-semibold transition-all active:scale-95 shadow-2xs cursor-pointer"
            title="Spotlight Search (Cmd + K)"
          >
            <Command className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
            <span className="hidden sm:inline">Search</span>
            <kbd className="hidden sm:inline-block px-1 py-0.2 rounded bg-white dark:bg-slate-900 text-[10px] font-mono border border-slate-200 dark:border-slate-700 text-slate-400">
              ⌘K
            </kbd>
          </button>

          {/* Sound Synthesizer Mute / Unmute Toggle */}
          <button
            onClick={handleToggleSound}
            className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 text-xs font-semibold transition-all active:scale-95 flex items-center justify-center shadow-2xs cursor-pointer"
            title={soundMuted ? 'Unmute Sound Effects' : 'Mute Sound Effects'}
            aria-label={soundMuted ? 'Unmute Sound Effects' : 'Mute Sound Effects'}
          >
            {soundMuted ? (
              <VolumeX className="w-4 h-4 text-slate-400" />
            ) : (
              <Volume2 className="w-4 h-4 text-emerald-500" />
            )}
          </button>

          {/* Light / Dark Mode Toggle */}
          <button
            onClick={onToggleTheme}
            className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 text-xs font-semibold transition-all active:scale-95 flex items-center justify-center shadow-2xs cursor-pointer"
            title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            aria-label={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          >
            {theme === 'dark' ? (
              <Sun className="w-4 h-4 text-amber-400 transition-transform duration-200 rotate-0 hover:rotate-45" />
            ) : (
              <Moon className="w-4 h-4 text-slate-700 transition-transform duration-200 rotate-0 hover:-rotate-12" />
            )}
          </button>

          {/* AI Advisor Button */}
          <button
            onClick={onOpenAI}
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-purple-50 dark:bg-purple-950/60 hover:bg-purple-100 dark:hover:bg-purple-900/60 text-purple-900 dark:text-purple-200 border border-purple-200/60 dark:border-purple-800 text-xs font-semibold transition-all active:scale-95 shadow-2xs cursor-pointer"
            title="Open LifeHub AI"
          >
            <Sparkles className="w-3.5 h-3.5 text-purple-600 dark:text-purple-400" />
            <span className="hidden sm:inline">LifeHub AI</span>
            <span className="sm:hidden">AI</span>
          </button>

          {/* User Profile Switcher Button */}
          <button
            onClick={onOpenAuthModal}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200/70 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-800 dark:text-slate-200 transition-all active:scale-95 shadow-2xs cursor-pointer"
            title="Switch User Profile"
          >
            <div className="w-5 h-5 rounded-full bg-slate-800 dark:bg-slate-700 text-white text-[10px] flex items-center justify-center font-bold">
              {user?.name ? user.name[0].toUpperCase() : 'A'}
            </div>
            <span className="hidden sm:inline truncate max-w-[90px]">{user?.name || 'Alex'}</span>
          </button>
        </div>
      </div>
    </header>
  );
};

