import React, { useState } from 'react';
import {
  Calculator,
  Award,
  TrendingUp,
  Percent,
  CheckCircle2,
  AlertCircle,
  Plus,
  Trash2,
  X,
  Target,
  Sparkles
} from 'lucide-react';

export const GPACalculatorModal = ({
  isOpen,
  onClose,
  courses = [],
}) => {
  const [activeTab, setActiveTab] = useState('finalScore'); // 'finalScore' | 'gpaCalc'

  // Final Exam Simulator State
  const [currentScore, setCurrentScore] = useState(84); // % earned so far
  const [currentWeight, setCurrentWeight] = useState(60); // % of total grade completed
  const [finalExamWeight, setFinalExamWeight] = useState(40); // % final exam weight
  const [targetGrade, setTargetGrade] = useState(90); // target %

  // Semester GPA Calculator courses list
  const gradePoints = {
    'A+': 4.0, 'A': 4.0, 'A-': 3.7,
    'B+': 3.3, 'B': 3.0, 'B-': 2.7,
    'C+': 2.3, 'C': 2.0, 'C-': 1.7,
    'D': 1.0, 'F': 0.0
  };

  const [gpaCourses, setGpaCourses] = useState(
    courses.length > 0
      ? courses.map((c, idx) => ({
          id: `c_${idx}`,
          name: c.name,
          credits: 3,
          grade: c.grade || 'A',
        }))
      : [
          { id: '1', name: 'Computer Networks', credits: 3, grade: 'A' },
          { id: '2', name: 'Data Structures & Algorithms', credits: 4, grade: 'A-' },
          { id: '3', name: 'Database Systems', credits: 3, grade: 'B+' },
          { id: '4', name: 'Linear Algebra', credits: 3, grade: 'A' },
        ]
  );

  const [priorGPA, setPriorGPA] = useState('3.75');
  const [priorCredits, setPriorCredits] = useState('45');

  // Math for Required Final Exam Score
  // Current Points = (currentScore * currentWeight) / 100
  // Target Points = targetGrade
  // Needed Points on Final = targetGrade - Current Points
  // Needed Final % = (Needed Points on Final / finalExamWeight) * 100
  const pointsEarnedSoFar = (currentScore * currentWeight) / 100;
  const pointsNeeded = targetGrade - pointsEarnedSoFar;
  const requiredFinalScore = finalExamWeight > 0 ? ((pointsNeeded / finalExamWeight) * 100).toFixed(1) : 0;

  // Semester GPA Calculation
  const totalSemesterCredits = gpaCourses.reduce((sum, c) => sum + (parseFloat(c.credits) || 0), 0);
  const totalQualityPoints = gpaCourses.reduce((sum, c) => {
    const pts = gradePoints[c.grade] ?? 4.0;
    return sum + pts * (parseFloat(c.credits) || 0);
  }, 0);
  const semesterGPA = totalSemesterCredits > 0 ? (totalQualityPoints / totalSemesterCredits).toFixed(2) : '0.00';

  // Cumulative GPA Calculation
  const pGPA = parseFloat(priorGPA) || 0;
  const pCredits = parseFloat(priorCredits) || 0;
  const cumulativeQualityPoints = pGPA * pCredits + totalQualityPoints;
  const totalCumulativeCredits = pCredits + totalSemesterCredits;
  const cumulativeGPA = totalCumulativeCredits > 0 ? (cumulativeQualityPoints / totalCumulativeCredits).toFixed(2) : '0.00';

  const handleAddCourseRow = () => {
    setGpaCourses((prev) => [
      ...prev,
      { id: `custom_${Date.now()}`, name: `Course ${prev.length + 1}`, credits: 3, grade: 'A' },
    ]);
  };

  const handleRemoveCourseRow = (id) => {
    setGpaCourses((prev) => prev.filter((c) => c.id !== id));
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-xs overflow-y-auto">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl w-full max-w-2xl max-h-[92vh] flex flex-col shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-150">
        {/* Header */}
        <div className="flex items-center justify-between p-4 sm:p-5 border-b border-slate-100 dark:border-slate-800 bg-gradient-to-r from-emerald-50/50 via-teal-50/30 to-transparent dark:from-emerald-950/30 dark:via-teal-950/20 dark:to-transparent">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-emerald-600 dark:bg-emerald-500 text-white flex items-center justify-center font-bold shadow-md shadow-emerald-500/20">
              <Calculator className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-slate-100">
                  Target Grade & GPA Simulator
                </h2>
                <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
                  Academic Math
                </span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Calculate the exact score you need on finals or forecast semester GPA
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation Tabs */}
        <div className="px-5 pt-4">
          <div className="flex items-center p-1 bg-slate-100 dark:bg-slate-800 rounded-xl text-xs font-bold">
            <button
              onClick={() => setActiveTab('finalScore')}
              className={`flex-1 py-2 text-center rounded-lg transition-all cursor-pointer ${
                activeTab === 'finalScore'
                  ? 'bg-white dark:bg-slate-700 text-emerald-600 dark:text-emerald-300 shadow-xs'
                  : 'text-slate-500 dark:text-slate-400'
              }`}
            >
              "What Do I Need on the Final?" Simulator
            </button>
            <button
              onClick={() => setActiveTab('gpaCalc')}
              className={`flex-1 py-2 text-center rounded-lg transition-all cursor-pointer ${
                activeTab === 'gpaCalc'
                  ? 'bg-white dark:bg-slate-700 text-emerald-600 dark:text-emerald-300 shadow-xs'
                  : 'text-slate-500 dark:text-slate-400'
              }`}
            >
              Semester & Cumulative GPA Planner
            </button>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-5 overflow-y-auto space-y-5 flex-1">
          {/* TAB 1: FINAL EXAM SCORE SIMULATOR */}
          {activeTab === 'finalScore' && (
            <div className="space-y-5">
              {/* Sliders and Inputs */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-slate-50 dark:bg-slate-800/40 p-4 rounded-2xl border border-slate-200/80 dark:border-slate-700/60">
                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs font-bold">
                    <span className="text-slate-700 dark:text-slate-300">Current Grade Average:</span>
                    <span className="text-blue-600 dark:text-blue-400 font-mono">{currentScore}%</span>
                  </div>
                  <input
                    type="range"
                    min="40"
                    max="100"
                    value={currentScore}
                    onChange={(e) => setCurrentScore(Number(e.target.value))}
                    className="w-full accent-blue-600 cursor-pointer"
                  />
                </div>

                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs font-bold">
                    <span className="text-slate-700 dark:text-slate-300">Weight Completed So Far:</span>
                    <span className="text-slate-600 dark:text-slate-300 font-mono">{currentWeight}%</span>
                  </div>
                  <input
                    type="range"
                    min="10"
                    max="90"
                    value={currentWeight}
                    onChange={(e) => {
                      const val = Number(e.target.value);
                      setCurrentWeight(val);
                      setFinalExamWeight(100 - val);
                    }}
                    className="w-full accent-slate-600 cursor-pointer"
                  />
                </div>

                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs font-bold">
                    <span className="text-slate-700 dark:text-slate-300">Final Exam Weight:</span>
                    <span className="text-purple-600 dark:text-purple-400 font-mono">{finalExamWeight}%</span>
                  </div>
                  <input
                    type="range"
                    min="10"
                    max="90"
                    value={finalExamWeight}
                    onChange={(e) => {
                      const val = Number(e.target.value);
                      setFinalExamWeight(val);
                      setCurrentWeight(100 - val);
                    }}
                    className="w-full accent-purple-600 cursor-pointer"
                  />
                </div>

                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs font-bold">
                    <span className="text-slate-700 dark:text-slate-300">Desired Target Grade:</span>
                    <span className="text-emerald-600 dark:text-emerald-400 font-mono">{targetGrade}% (A)</span>
                  </div>
                  <input
                    type="range"
                    min="60"
                    max="100"
                    value={targetGrade}
                    onChange={(e) => setTargetGrade(Number(e.target.value))}
                    className="w-full accent-emerald-600 cursor-pointer"
                  />
                </div>
              </div>

              {/* Dynamic Target Outcome Card */}
              <div
                className={`p-6 rounded-3xl border-2 shadow-sm text-center space-y-2 transition-all ${
                  parseFloat(requiredFinalScore) <= 100
                    ? 'bg-emerald-50/60 dark:bg-emerald-950/30 border-emerald-300 dark:border-emerald-700'
                    : 'bg-rose-50/60 dark:bg-rose-950/30 border-rose-300 dark:border-rose-700'
                }`}
              >
                <span className="text-[11px] font-extrabold uppercase tracking-widest text-slate-500 dark:text-slate-400 block">
                  Required Final Exam Score to Get {targetGrade}%
                </span>
                <div className="text-4xl sm:text-5xl font-black font-mono tracking-tight text-slate-900 dark:text-slate-100">
                  {requiredFinalScore}%
                </div>

                <div className="flex items-center justify-center gap-2 pt-1 text-xs font-semibold">
                  {parseFloat(requiredFinalScore) <= 80 ? (
                    <span className="text-emerald-700 dark:text-emerald-400 flex items-center gap-1">
                      <CheckCircle2 className="w-4 h-4" />
                      Very achievable with focused revision!
                    </span>
                  ) : parseFloat(requiredFinalScore) <= 95 ? (
                    <span className="text-amber-700 dark:text-amber-400 flex items-center gap-1">
                      <Target className="w-4 h-4" />
                      Challenging but doable — execute deep work sprints.
                    </span>
                  ) : (
                    <span className="text-rose-700 dark:text-rose-400 flex items-center gap-1">
                      <AlertCircle className="w-4 h-4" />
                      High pressure — consider extra credit if available.
                    </span>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: SEMESTER & CUMULATIVE GPA PLANNER */}
          {activeTab === 'gpaCalc' && (
            <div className="space-y-4">
              {/* Prior GPA Context */}
              <div className="grid grid-cols-2 gap-3 p-3.5 bg-slate-50 dark:bg-slate-800/40 rounded-2xl border border-slate-200/80 dark:border-slate-700 text-xs">
                <div className="space-y-1">
                  <label className="font-bold text-slate-700 dark:text-slate-300">Prior Cumulative GPA</label>
                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    max="4.0"
                    value={priorGPA}
                    onChange={(e) => setPriorGPA(e.target.value)}
                    className="w-full px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono"
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-bold text-slate-700 dark:text-slate-300">Prior Completed Credits</label>
                  <input
                    type="number"
                    min="0"
                    value={priorCredits}
                    onChange={(e) => setPriorCredits(e.target.value)}
                    className="w-full px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono"
                  />
                </div>
              </div>

              {/* Course list rows */}
              <div className="space-y-2">
                <div className="flex justify-between items-center px-1">
                  <span className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wide">
                    Current Semester Modules
                  </span>
                  <button
                    onClick={handleAddCourseRow}
                    className="text-xs font-bold text-emerald-600 dark:text-emerald-400 hover:underline flex items-center gap-1 cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add Course</span>
                  </button>
                </div>

                {gpaCourses.map((c) => (
                  <div
                    key={c.id}
                    className="p-3 bg-white dark:bg-slate-800/80 rounded-xl border border-slate-200 dark:border-slate-700 flex items-center justify-between gap-2 text-xs"
                  >
                    <span className="font-semibold text-slate-900 dark:text-slate-100 flex-1 truncate">
                      {c.name}
                    </span>

                    <div className="flex items-center gap-2">
                      <div className="flex items-center gap-1">
                        <span className="text-slate-400 text-[10px]">Credits:</span>
                        <input
                          type="number"
                          min="1"
                          max="6"
                          value={c.credits}
                          onChange={(e) => {
                            const val = e.target.value;
                            setGpaCourses(prev => prev.map(item => item.id === c.id ? { ...item, credits: val } : item));
                          }}
                          className="w-12 px-2 py-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-center font-mono font-bold"
                        />
                      </div>

                      <select
                        value={c.grade}
                        onChange={(e) => {
                          const val = e.target.value;
                          setGpaCourses(prev => prev.map(item => item.id === c.id ? { ...item, grade: val } : item));
                        }}
                        className="px-2.5 py-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 font-bold text-slate-900 dark:text-slate-100"
                      >
                        {Object.keys(gradePoints).map((g) => (
                          <option key={g} value={g}>
                            {g} ({gradePoints[g]})
                          </option>
                        ))}
                      </select>

                      <button
                        onClick={() => handleRemoveCourseRow(c.id)}
                        className="p-1 text-slate-400 hover:text-rose-500 transition-colors"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* GPA Results Summary Banner */}
              <div className="grid grid-cols-2 gap-4 p-4 rounded-2xl bg-emerald-50/70 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-center">
                <div>
                  <span className="text-[10px] font-bold text-emerald-800 dark:text-emerald-300 uppercase tracking-widest block">
                    Semester GPA
                  </span>
                  <span className="text-2xl font-black font-mono text-emerald-900 dark:text-emerald-100">
                    {semesterGPA}
                  </span>
                </div>
                <div>
                  <span className="text-[10px] font-bold text-emerald-800 dark:text-emerald-300 uppercase tracking-widest block">
                    New Cumulative GPA
                  </span>
                  <span className="text-2xl font-black font-mono text-emerald-900 dark:text-emerald-100">
                    {cumulativeGPA}
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 text-xs font-bold rounded-xl bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 hover:opacity-90 transition-opacity cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
