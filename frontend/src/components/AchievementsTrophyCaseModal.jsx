import React from 'react';
import {
  Award,
  Flame,
  Sparkles,
  CheckCircle2,
  Lock,
  X,
  Brain,
  GraduationCap,
  PiggyBank,
  FolderGit2,
  HeartPulse,
  Footprints,
  Star
} from 'lucide-react';
import { calculateUserGamification } from '../utils/achievements.js';
import { triggerCelebrationConfetti } from '../utils/confetti.js';
import { playLevelUpSound, playClickSound } from '../utils/audioEffects.js';

const ICON_MAP = {
  Footprints,
  Brain,
  Flame,
  FolderGit2,
  PiggyBank,
  HeartPulse,
  GraduationCap,
  Star,
};

export const AchievementsTrophyCaseModal = ({ isOpen, onClose, data }) => {
  if (!isOpen) return null;

  const gamification = calculateUserGamification(data);

  const handleBadgeClick = (badge) => {
    playClickSound();
    if (badge.unlocked) {
      triggerCelebrationConfetti('fireworks');
      playLevelUpSound();
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white dark:bg-slate-900 rounded-3xl max-w-2xl w-full p-5 sm:p-6 space-y-5 shadow-2xl border border-slate-200 dark:border-slate-800 text-xs max-h-[85vh] overflow-y-auto">
        {/* Modal Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-purple-50 dark:bg-purple-950/60 text-purple-600 dark:text-purple-400 flex items-center justify-center font-bold shadow-xs">
              <Flame className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-slate-100">
                Achievements & Life XP Trophy Case
              </h2>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                Earn XP and unlock milestone trophies through daily discipline and deep work
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-xl text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Level & XP Hero Header */}
        <div className="bg-gradient-to-br from-purple-900 via-slate-900 to-indigo-950 text-white rounded-3xl p-5 sm:p-6 shadow-md space-y-4">
          <div className="flex items-center justify-between gap-3">
            <div>
              <span className="text-[10px] font-extrabold uppercase tracking-widest text-purple-300">
                Current Standing
              </span>
              <h3 className="text-xl sm:text-2xl font-black text-white flex items-center gap-2">
                Level {gamification.level} • {gamification.rankTitle}
              </h3>
            </div>
            <div className="text-right">
              <span className="text-2xl sm:text-3xl font-extrabold font-mono text-purple-300">
                {gamification.totalXP}
              </span>
              <span className="text-xs text-slate-400 block">Total Life XP</span>
            </div>
          </div>

          {/* Progress bar to next level */}
          <div className="space-y-1.5">
            <div className="flex justify-between text-[11px] text-purple-200 font-semibold">
              <span>Next Rank Progress</span>
              <span>{gamification.progressPercent}%</span>
            </div>
            <div className="w-full bg-purple-950/80 rounded-full h-2.5 overflow-hidden border border-purple-800/60">
              <div
                className="bg-gradient-to-r from-purple-400 to-pink-400 h-2.5 rounded-full transition-all duration-700"
                style={{ width: `${gamification.progressPercent}%` }}
              />
            </div>
          </div>
        </div>

        {/* Badges Grid */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h4 className="font-bold text-slate-900 dark:text-slate-100 text-xs">
              Milestone Trophies ({gamification.unlockedCount} of {gamification.totalBadgesCount} Unlocked)
            </h4>
            <span className="text-[11px] text-slate-500 dark:text-slate-400">
              Click unlocked badges for celebratory fireworks!
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {gamification.badges.map((badge) => {
              const IconComp = ICON_MAP[badge.icon] || Star;
              return (
                <div
                  key={badge.id}
                  onClick={() => handleBadgeClick(badge)}
                  className={`p-3.5 rounded-2xl border transition-all cursor-pointer ${
                    badge.unlocked
                      ? 'bg-white dark:bg-slate-800/80 border-purple-200 dark:border-purple-800/80 shadow-xs hover:border-purple-400 hover:scale-[1.01]'
                      : 'bg-slate-50 dark:bg-slate-800/30 border-slate-200/60 dark:border-slate-800/60 opacity-60'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div
                      className={`w-10 h-10 rounded-2xl flex items-center justify-center shrink-0 ${
                        badge.unlocked
                          ? 'bg-purple-100 dark:bg-purple-950 text-purple-600 dark:text-purple-300 font-bold shadow-xs'
                          : 'bg-slate-200 dark:bg-slate-700 text-slate-400'
                      }`}
                    >
                      {badge.unlocked ? <IconComp className="w-5 h-5" /> : <Lock className="w-4 h-4" />}
                    </div>

                    <div className="min-w-0 flex-1 space-y-1">
                      <div className="flex items-center justify-between gap-1">
                        <span className="font-bold text-slate-900 dark:text-slate-100 truncate text-xs">
                          {badge.title}
                        </span>
                        <span className="text-[10px] font-extrabold px-1.5 py-0.5 rounded bg-purple-50 dark:bg-purple-950 text-purple-700 dark:text-purple-300 font-mono">
                          +{badge.xpReward} XP
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 line-clamp-2">
                        {badge.description}
                      </p>
                      <div className="pt-0.5">
                        <span
                          className={`text-[10px] font-bold ${
                            badge.unlocked
                              ? 'text-emerald-600 dark:text-emerald-400 flex items-center gap-1'
                              : 'text-slate-400'
                          }`}
                        >
                          {badge.unlocked ? (
                            <>
                              <CheckCircle2 className="w-3 h-3" />
                              <span>Unlocked</span>
                            </>
                          ) : (
                            'Locked'
                          )}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="flex justify-end pt-2">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-slate-900 dark:bg-slate-800 hover:bg-slate-800 dark:hover:bg-slate-700 text-white font-semibold text-xs transition-colors"
          >
            Close Trophy Case
          </button>
        </div>
      </div>
    </div>
  );
};
