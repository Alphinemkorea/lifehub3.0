import React, { useState } from 'react';
import {
  CalendarCheck,
  Plus,
  Trash2,
  CheckCircle2,
  AlertCircle,
  HelpCircle
} from 'lucide-react';

export const WeeklyReviewModule = ({
  reviews = [],
  onAddWeeklyReview,
}) => {
  const [showAddModal, setShowAddModal] = useState(false);

  const [wins, setWins] = useState('');
  const [challenges, setChallenges] = useState('');
  const [nextFocus, setNextFocus] = useState('');
  const [rateHealth, setRateHealth] = useState(4);
  const [rateFinance, setRateFinance] = useState(4);
  const [rateEducation, setRateEducation] = useState(5);
  const [rateSocial, setRateSocial] = useState(4);

  const safeReviews = reviews || [];

  const handleCreateReview = (e) => {
    e.preventDefault();
    if (!wins.trim()) return;

    onAddWeeklyReview({
      date: new Date().toISOString().split('T')[0],
      wins: wins.split('\n').filter(Boolean),
      challenges: challenges.split('\n').filter(Boolean),
      nextWeekFocus: nextFocus.split('\n').filter(Boolean),
      lifeAreaRatings: {
        health: Number(rateHealth),
        finance: Number(rateFinance),
        education: Number(rateEducation),
        social: Number(rateSocial),
      },
    });

    setWins('');
    setChallenges('');
    setNextFocus('');
    setShowAddModal(false);
  };

  return (
    <div className="space-y-5 pb-10 max-w-5xl mx-auto">
      {/* 1. Header */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 rounded-2xl p-4 sm:p-5 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-3 transition-colors">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-teal-50 dark:bg-teal-950/40 text-teal-600 dark:text-teal-400 flex items-center justify-center font-bold">
            <CalendarCheck className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">Weekly Reviews & Retrospectives</h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">Reflect on achievements, bottlenecks, and reset weekly priorities.</p>
          </div>
        </div>

        <button
          onClick={() => setShowAddModal(true)}
          className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-teal-600 hover:bg-teal-500 text-white font-semibold text-xs transition-colors shadow-2xs self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>New Review</span>
        </button>
      </div>

      {/* Retrospectives List */}
      {safeReviews.length === 0 ? (
        <div className="p-8 text-center bg-white dark:bg-slate-900 border border-dashed border-slate-200 dark:border-slate-800 rounded-2xl space-y-1 text-xs text-slate-400 dark:text-slate-500">
          No weekly reviews recorded yet. Click "+ New Review" to perform your retrospective.
        </div>
      ) : (
        <div className="space-y-4">
          {safeReviews.map((rev) => (
            <div
              key={rev.id}
              className="bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 rounded-2xl p-4 sm:p-5 shadow-2xs space-y-3.5 transition-colors"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2.5 border-b border-slate-100 dark:border-slate-800">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-slate-900 dark:text-slate-100 text-sm">Week of {rev.date}</span>
                  <span className="text-[10px] font-bold uppercase text-teal-700 dark:text-teal-300 bg-teal-50 dark:bg-teal-950/60 px-2 py-0.5 rounded-full">
                    Completed
                  </span>
                </div>

                <div className="flex items-center gap-3 text-[11px] font-medium text-slate-500 dark:text-slate-400">
                  <span>Edu: <b className="text-slate-800 dark:text-slate-200">{rev.lifeAreaRatings?.education || '-'}/5</b></span>
                  <span>Health: <b className="text-slate-800 dark:text-slate-200">{rev.lifeAreaRatings?.health || '-'}/5</b></span>
                  <span>Finance: <b className="text-slate-800 dark:text-slate-200">{rev.lifeAreaRatings?.finance || '-'}/5</b></span>
                  <span>Social: <b className="text-slate-800 dark:text-slate-200">{rev.lifeAreaRatings?.social || '-'}/5</b></span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
                <div className="p-3 rounded-xl bg-emerald-50/50 dark:bg-emerald-950/20 border border-emerald-100 dark:border-emerald-900/30 space-y-1.5">
                  <span className="font-bold text-emerald-900 dark:text-emerald-300 flex items-center gap-1.5 text-xs">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                    <span>Key Wins</span>
                  </span>
                  <ul className="space-y-1 text-slate-700 dark:text-slate-300">
                    {rev.wins?.map((w, idx) => (
                      <li key={idx} className="flex items-start gap-1.5">
                        <span className="text-emerald-500">•</span>
                        <span>{w}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-3 rounded-xl bg-rose-50/50 dark:bg-rose-950/20 border border-rose-100 dark:border-rose-900/30 space-y-1.5">
                  <span className="font-bold text-rose-900 dark:text-rose-300 flex items-center gap-1.5 text-xs">
                    <AlertCircle className="w-3.5 h-3.5 text-rose-600 dark:text-rose-400" />
                    <span>Challenges</span>
                  </span>
                  <ul className="space-y-1 text-slate-700 dark:text-slate-300">
                    {rev.challenges?.map((c, idx) => (
                      <li key={idx} className="flex items-start gap-1.5">
                        <span className="text-rose-500">•</span>
                        <span>{c}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-3 rounded-xl bg-blue-50/50 dark:bg-blue-950/20 border border-blue-100 dark:border-blue-900/30 space-y-1.5">
                  <span className="font-bold text-blue-900 dark:text-blue-300 flex items-center gap-1.5 text-xs">
                    <HelpCircle className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
                    <span>Next Week Focus</span>
                  </span>
                  <ul className="space-y-1 text-slate-700 dark:text-slate-300">
                    {rev.nextWeekFocus?.map((f, idx) => (
                      <li key={idx} className="flex items-start gap-1.5">
                        <span className="text-blue-500">•</span>
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ADD REVIEW MODAL */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 rounded-2xl max-w-md w-full p-5 sm:p-6 space-y-4 shadow-xl border border-slate-200 dark:border-slate-800 text-xs">
            <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">Log Weekly Retrospective</h3>
            <form onSubmit={handleCreateReview} className="space-y-3">
              <div>
                <label className="font-semibold text-slate-700 dark:text-slate-300 block mb-1">Key Wins (one per line)</label>
                <textarea
                  rows={2}
                  required
                  value={wins}
                  onChange={(e) => setWins(e.target.value)}
                  placeholder="Completed distributed systems lab&#10;Met weekly savings target"
                  className="w-full px-3 py-2 border border-slate-200 dark:border-slate-700 rounded-xl bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100"
                />
              </div>

              <div>
                <label className="font-semibold text-slate-700 dark:text-slate-300 block mb-1">Challenges & Obstacles</label>
                <textarea
                  rows={2}
                  value={challenges}
                  onChange={(e) => setChallenges(e.target.value)}
                  placeholder="Late sleep on Thursday&#10;Too much takeout"
                  className="w-full px-3 py-2 border border-slate-200 dark:border-slate-700 rounded-xl bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100"
                />
              </div>

              <div>
                <label className="font-semibold text-slate-700 dark:text-slate-300 block mb-1">Next Week Focus</label>
                <textarea
                  rows={2}
                  value={nextFocus}
                  onChange={(e) => setNextFocus(e.target.value)}
                  placeholder="Complete job application pipeline&#10;Hydration consistency"
                  className="w-full px-3 py-2 border border-slate-200 dark:border-slate-700 rounded-xl bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100"
                />
              </div>

              <div className="grid grid-cols-4 gap-2 pt-1">
                <div>
                  <label className="font-semibold text-slate-600 dark:text-slate-400 block mb-1 text-[10px]">Edu (1-5)</label>
                  <input
                    type="number"
                    min="1"
                    max="5"
                    value={rateEducation}
                    onChange={(e) => setRateEducation(e.target.value)}
                    className="w-full px-2 py-1.5 border border-slate-200 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 text-center font-bold"
                  />
                </div>
                <div>
                  <label className="font-semibold text-slate-600 dark:text-slate-400 block mb-1 text-[10px]">Health (1-5)</label>
                  <input
                    type="number"
                    min="1"
                    max="5"
                    value={rateHealth}
                    onChange={(e) => setRateHealth(e.target.value)}
                    className="w-full px-2 py-1.5 border border-slate-200 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 text-center font-bold"
                  />
                </div>
                <div>
                  <label className="font-semibold text-slate-600 dark:text-slate-400 block mb-1 text-[10px]">Finance (1-5)</label>
                  <input
                    type="number"
                    min="1"
                    max="5"
                    value={rateFinance}
                    onChange={(e) => setRateFinance(e.target.value)}
                    className="w-full px-2 py-1.5 border border-slate-200 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 text-center font-bold"
                  />
                </div>
                <div>
                  <label className="font-semibold text-slate-600 dark:text-slate-400 block mb-1 text-[10px]">Social (1-5)</label>
                  <input
                    type="number"
                    min="1"
                    max="5"
                    value={rateSocial}
                    onChange={(e) => setRateSocial(e.target.value)}
                    className="w-full px-2 py-1.5 border border-slate-200 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 text-center font-bold"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-3.5 py-2 rounded-xl text-slate-600 dark:text-slate-400 font-semibold hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-slate-900 dark:bg-teal-600 text-white font-semibold hover:bg-slate-800 dark:hover:bg-teal-500"
                >
                  Save Retrospective
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
