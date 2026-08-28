import React from 'react';
import { Award, Flame, Sparkles, ArrowRight, Download, Command } from 'lucide-react';
import { calculateLifeScore } from '../utils/lifeScore.js';
import { calculateUserGamification } from '../utils/achievements.js';
import { playClickSound } from '../utils/audioEffects.js';

export const LifeScoreWidget = ({
  data,
  onOpenLifeScore,
  onOpenTrophyCase,
  onOpenCommandPalette,
  onOpenBackup,
}) => {
  const scoreData = calculateLifeScore(data);
  const gamification = calculateUserGamification(data);

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
      {/* Life Score Quick Banner */}
      <div
        onClick={() => {
          playClickSound();
          onOpenLifeScore();
        }}
        className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-3xl p-4.5 shadow-2xs hover:border-amber-400 dark:hover:border-amber-500/60 transition-all cursor-pointer group flex items-center justify-between"
      >
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-amber-50 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400 flex items-center justify-center font-bold shadow-2xs group-hover:scale-105 transition-transform">
            <Award className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="text-[10px] font-extrabold uppercase tracking-widest text-slate-400">
                Life Score
              </span>
              <span className="text-[10px] font-bold px-1.5 py-0.2 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300">
                {scoreData.tier.label}
              </span>
            </div>
            <div className="flex items-baseline gap-1.5">
              <span className="text-xl font-black font-mono text-slate-900 dark:text-slate-100">
                {scoreData.totalScore}
              </span>
              <span className="text-xs text-slate-400 font-medium">/ 100</span>
            </div>
          </div>
        </div>
        <span className="text-xs font-bold text-amber-600 dark:text-amber-400 group-hover:translate-x-0.5 transition-transform flex items-center gap-0.5">
          Debrief <ArrowRight className="w-3.5 h-3.5" />
        </span>
      </div>

      {/* Gamification & XP Banner */}
      <div
        onClick={() => {
          playClickSound();
          onOpenTrophyCase();
        }}
        className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-3xl p-4.5 shadow-2xs hover:border-purple-400 dark:hover:border-purple-500/60 transition-all cursor-pointer group flex items-center justify-between"
      >
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-purple-50 dark:bg-purple-950/60 text-purple-600 dark:text-purple-400 flex items-center justify-center font-bold shadow-2xs group-hover:scale-105 transition-transform">
            <Flame className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-slate-400 block">
              Level {gamification.level} • {gamification.rankTitle}
            </span>
            <div className="flex items-baseline gap-1.5">
              <span className="text-xl font-black font-mono text-purple-600 dark:text-purple-400">
                {gamification.totalXP}
              </span>
              <span className="text-xs text-slate-400 font-medium">XP</span>
            </div>
          </div>
        </div>
        <span className="text-xs font-bold text-purple-600 dark:text-purple-400 group-hover:translate-x-0.5 transition-transform flex items-center gap-0.5">
          Trophies <ArrowRight className="w-3.5 h-3.5" />
        </span>
      </div>

      {/* Spotlight Command Palette Quick Trigger & Backup */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-3xl p-4 shadow-2xs flex items-center justify-between gap-2">
        <button
          onClick={() => {
            playClickSound();
            onOpenCommandPalette();
          }}
          className="flex-1 flex items-center justify-between px-3 py-2 rounded-2xl bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700/80 text-slate-700 dark:text-slate-200 text-xs font-semibold transition-all border border-slate-200/60 dark:border-slate-700/60 cursor-pointer"
        >
          <div className="flex items-center gap-2">
            <Command className="w-4 h-4 text-blue-500" />
            <span>Spotlight Search</span>
          </div>
          <kbd className="px-1.5 py-0.5 rounded bg-white dark:bg-slate-900 text-[10px] font-mono border border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400">
            ⌘K
          </kbd>
        </button>

        <button
          onClick={() => {
            playClickSound();
            onOpenBackup();
          }}
          className="p-2.5 rounded-2xl bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 border border-slate-200/60 dark:border-slate-700/60 transition-colors cursor-pointer"
          title="Backup & Calendar Sync"
        >
          <Download className="w-4 h-4 text-emerald-500" />
        </button>
      </div>
    </div>
  );
};
