import React, { useState } from 'react';
import {
  Award,
  Sparkles,
  CheckCircle2,
  GraduationCap,
  PiggyBank,
  HeartPulse,
  Flame,
  X,
  TrendingUp,
  AlertTriangle,
  ArrowRight,
  RefreshCw,
  Share2
} from 'lucide-react';
import { calculateLifeScore } from '../utils/lifeScore.js';
import { triggerCelebrationConfetti } from '../utils/confetti.js';
import { playLevelUpSound, playClickSound } from '../utils/audioEffects.js';

export const LifeScoreDebriefModal = ({ isOpen, onClose, data }) => {
  const [isGeneratingAI, setIsGeneratingAI] = useState(false);
  const [aiDebrief, setAiDebrief] = useState(null);

  if (!isOpen) return null;

  const scoreData = calculateLifeScore(data);

  const handleGenerateDebrief = async () => {
    setIsGeneratingAI(true);
    playClickSound();

    try {
      const response = await fetch('/api/gemini/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: `Analyze this user's overall LifeHub OS metrics and generate a concise, highly actionable Weekly Executive Debrief for Alex:
          - Overall Life Score: ${scoreData.totalScore}/100 (${scoreData.tier.label})
          - Academic Deep Work: ${scoreData.pillars[0].score}% (${scoreData.pillars[0].note})
          - Habit Consistency: ${scoreData.pillars[1].score}% (${scoreData.pillars[1].note})
          - Financial Fortress: ${scoreData.pillars[2].score}% (${scoreData.pillars[2].note})
          - Health & Vitality: ${scoreData.pillars[3].score}% (${scoreData.pillars[3].note})

          Provide a JSON response in the format:
          {
            "headline": "Brief punchy summary title",
            "biggestWin": "1-2 sentence celebration of their strongest pillar this week",
            "burnoutWarning": "Observation on sleep/study balance or 'Equilibrium optimal'",
            "topPriorities": ["Action 1", "Action 2", "Action 3"],
            "quote": "Inspiring closing phrase for the upcoming week"
          }`,
        }),
      });

      if (response.ok) {
        const resData = await response.json();
        let parsed = null;
        try {
          const rawText = resData.text || resData.response || '';
          const cleaned = rawText.replace(/```json/g, '').replace(/```/g, '').trim();
          parsed = JSON.parse(cleaned);
        } catch {
          parsed = null;
        }

        if (parsed) {
          setAiDebrief(parsed);
          triggerCelebrationConfetti('stars');
          playLevelUpSound();
          setIsGeneratingAI(false);
          return;
        }
      }
    } catch (e) {
      console.warn('AI Debrief API fallback', e);
    }

    // Smart fallback debrief if API is offline
    setTimeout(() => {
      setAiDebrief({
        headline: `High Trajectory Equilibrium (${scoreData.totalScore}/100)`,
        biggestWin: `Exceptional performance in ${scoreData.pillars.sort((a,b) => b.score - a.score)[0].name} with solid momentum.`,
        burnoutWarning: 'Equilibrium optimal. Ensure you protect a 20-minute daily decompression buffer.',
        topPriorities: [
          'Maintain your daily deep study cadence with 45-minute Pomodoro sprints.',
          'Review upcoming assignment deadlines and calibrate GPA target exams.',
          'Execute scheduled transfers toward your active savings goals.',
        ],
        quote: 'Excellence is not an act, but a disciplined habit repeated daily.',
      });
      triggerCelebrationConfetti('stars');
      playLevelUpSound();
      setIsGeneratingAI(false);
    }, 800);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white dark:bg-slate-900 rounded-3xl max-w-2xl w-full p-5 sm:p-6 space-y-5 shadow-2xl border border-slate-200 dark:border-slate-800 text-xs max-h-[85vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-amber-50 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400 flex items-center justify-center font-bold shadow-xs">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-slate-100">
                Unified Life Score & Weekly Synthesis
              </h2>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                Holistic performance index calculated across all active life pillars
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

        {/* Big Life Score Hero Card */}
        <div className="bg-gradient-to-br from-slate-900 to-slate-800 text-white rounded-3xl p-5 sm:p-6 shadow-md relative overflow-hidden">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <span className="text-[10px] font-extrabold uppercase tracking-widest text-slate-400">
                Composite Life Index
              </span>
              <div className="flex items-baseline gap-2">
                <span className="text-4xl sm:text-5xl font-extrabold font-mono text-white">
                  {scoreData.totalScore}
                </span>
                <span className="text-lg font-medium text-slate-400">/ 100</span>
              </div>
              <div className="flex items-center gap-2 pt-1">
                <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                  {scoreData.tier.label}
                </span>
                <span className="text-xs text-slate-300">{scoreData.tier.message}</span>
              </div>
            </div>

            <button
              onClick={handleGenerateDebrief}
              disabled={isGeneratingAI}
              className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-2xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-bold text-xs shadow-md transition-all cursor-pointer disabled:opacity-50 shrink-0"
            >
              <Sparkles className="w-4 h-4 animate-spin-slow" />
              <span>{isGeneratingAI ? 'Synthesizing AI Review...' : 'Generate AI Debrief'}</span>
            </button>
          </div>
        </div>

        {/* 4 Pillars Breakdown Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {scoreData.pillars.map((p, idx) => (
            <div
              key={idx}
              className="bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/60 rounded-2xl p-3.5 space-y-2"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-slate-900 dark:text-slate-100 text-xs">{p.name}</span>
                </div>
                <span className="font-mono font-extrabold text-slate-900 dark:text-slate-100 text-xs">
                  {p.score}%
                </span>
              </div>
              <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2 overflow-hidden">
                <div
                  className="bg-blue-600 dark:bg-blue-500 h-2 rounded-full transition-all duration-500"
                  style={{ width: `${p.score}%` }}
                />
              </div>
              <p className="text-[10px] text-slate-500 dark:text-slate-400 truncate">{p.note}</p>
            </div>
          ))}
        </div>

        {/* AI Weekly Synthesis Card */}
        {aiDebrief && (
          <div className="bg-purple-50/80 dark:bg-purple-950/30 border border-purple-200/80 dark:border-purple-800/60 rounded-3xl p-4 sm:p-5 space-y-3.5 animate-in fade-in">
            <div className="flex items-center gap-2 text-purple-900 dark:text-purple-200 font-bold text-xs">
              <Sparkles className="w-4 h-4 text-purple-600 dark:text-purple-400" />
              <span>AI Weekly Debrief & Strategic Action Plan</span>
            </div>

            <div className="space-y-1.5">
              <h4 className="font-extrabold text-slate-900 dark:text-slate-100 text-sm">{aiDebrief.headline}</h4>
              <p className="text-xs text-slate-700 dark:text-slate-300">🎉 <strong>Biggest Win:</strong> {aiDebrief.biggestWin}</p>
              <p className="text-xs text-slate-700 dark:text-slate-300">⚖️ <strong>Equilibrium:</strong> {aiDebrief.burnoutWarning}</p>
            </div>

            <div className="pt-2 border-t border-purple-200/60 dark:border-purple-800/40 space-y-1.5">
              <span className="font-bold text-[11px] text-slate-900 dark:text-slate-100 block">Top 3 Next-Week Action Items:</span>
              <ul className="space-y-1">
                {aiDebrief.topPriorities?.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-xs text-slate-700 dark:text-slate-300">
                    <CheckCircle2 className="w-3.5 h-3.5 text-purple-600 dark:text-purple-400 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {aiDebrief.quote && (
              <p className="text-[11px] italic text-purple-800 dark:text-purple-300 pt-1 font-serif">
                "{aiDebrief.quote}"
              </p>
            )}
          </div>
        )}

        <div className="flex justify-end pt-2">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-slate-900 dark:bg-slate-800 hover:bg-slate-800 dark:hover:bg-slate-700 text-white font-semibold text-xs transition-colors"
          >
            Close Debrief
          </button>
        </div>
      </div>
    </div>
  );
};
