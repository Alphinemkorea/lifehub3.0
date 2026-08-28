import React, { useState } from 'react';
import {
  Sparkles,
  BookOpen,
  HelpCircle,
  CheckCircle2,
  XCircle,
  RotateCw,
  ChevronLeft,
  ChevronRight,
  Brain,
  X,
  Loader2,
  Award,
  Flame,
  Check,
  Lightbulb
} from 'lucide-react';

export const AIFlashcardsModal = ({
  isOpen,
  onClose,
  courses = [],
  initialCourse = '',
  initialTopic = '',
}) => {
  const [selectedCourse, setSelectedCourse] = useState(initialCourse || courses[0]?.name || 'Computer Networks');
  const [topicInput, setTopicInput] = useState(initialTopic || 'OSI Layer & TCP Protocols');
  const [customNotes, setCustomNotes] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // Deck state
  const [deckData, setDeckData] = useState(null);
  const [activeMode, setActiveMode] = useState('flashcards'); // 'flashcards' | 'quiz'
  const [currentCardIndex, setCurrentCardIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [showHint, setShowHint] = useState(false);

  // Spaced repetition ratings for current deck: cardId -> 'easy' | 'good' | 'hard'
  const [cardRatings, setCardRatings] = useState({});

  // Quiz Mode State
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [submittedQuiz, setSubmittedQuiz] = useState(false);

  const handleGenerateDeck = async (e) => {
    if (e) e.preventDefault();
    if (!topicInput.trim()) return;

    setIsLoading(true);
    setDeckData(null);
    setCurrentCardIndex(0);
    setIsFlipped(false);
    setShowHint(false);
    setCardRatings({});
    setSelectedAnswers({});
    setSubmittedQuiz(false);

    try {
      const res = await fetch('/api/ai/flashcards', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          courseName: selectedCourse,
          topic: topicInput.trim(),
          customNotes: customNotes.trim(),
          count: 8,
        }),
      });

      const json = await res.json();
      if (json.status === 'ok' && json.data) {
        setDeckData(json.data);
      }
    } catch (err) {
      console.error('Failed to generate flashcards:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleRateCard = (rating) => {
    if (!deckData?.cards) return;
    const currentCard = deckData.cards[currentCardIndex];
    if (!currentCard) return;

    setCardRatings((prev) => ({
      ...prev,
      [currentCard.id]: rating,
    }));

    // Auto advance to next card if not at the end
    if (currentCardIndex < deckData.cards.length - 1) {
      setIsFlipped(false);
      setShowHint(false);
      setTimeout(() => {
        setCurrentCardIndex((prev) => prev + 1);
      }, 150);
    }
  };

  const cards = deckData?.cards || [];
  const quiz = deckData?.quiz || [];
  const currentCard = cards[currentCardIndex];
  const masteredCount = Object.values(cardRatings).filter(r => r === 'easy' || r === 'good').length;

  const calculateQuizScore = () => {
    let correct = 0;
    quiz.forEach((q) => {
      if (selectedAnswers[q.id] === q.correctIndex) {
        correct += 1;
      }
    });
    return { score: correct, total: quiz.length, percent: Math.round((correct / (quiz.length || 1)) * 100) };
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-xs overflow-y-auto">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl w-full max-w-3xl max-h-[92vh] flex flex-col shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-150">
        {/* Header */}
        <div className="flex items-center justify-between p-4 sm:p-5 border-b border-slate-100 dark:border-slate-800 bg-gradient-to-r from-purple-50/50 via-indigo-50/30 to-transparent dark:from-purple-950/30 dark:via-indigo-950/20 dark:to-transparent">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-purple-600 dark:bg-purple-500 text-white flex items-center justify-center font-bold shadow-md shadow-purple-500/20">
              <Brain className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-slate-100">
                  AI Active Recall & Flashcard Master
                </h2>
                <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-purple-100 dark:bg-purple-950 text-purple-700 dark:text-purple-300 border border-purple-200 dark:border-purple-800">
                  Spaced Repetition
                </span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Generate high-yield testing decks and multiple-choice quizzes with instant mastery feedback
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

        {/* Modal Body */}
        <div className="p-4 sm:p-6 overflow-y-auto space-y-5 flex-1">
          {/* 1. Generator Form */}
          <form onSubmit={handleGenerateDeck} className="bg-slate-50 dark:bg-slate-800/40 p-4 rounded-2xl border border-slate-200/80 dark:border-slate-700/60 space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
              <div className="sm:col-span-5 space-y-1">
                <label className="text-[11px] font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wide">
                  Course
                </label>
                <select
                  value={selectedCourse}
                  onChange={(e) => setSelectedCourse(e.target.value)}
                  className="w-full px-3 py-2 text-xs font-semibold rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:outline-hidden focus:ring-2 focus:ring-purple-500"
                >
                  {courses.length > 0 ? (
                    courses.map((c) => (
                      <option key={c.name} value={c.name}>
                        {c.name}
                      </option>
                    ))
                  ) : (
                    <option value="Computer Networks">Computer Networks</option>
                  )}
                </select>
              </div>

              <div className="sm:col-span-7 space-y-1">
                <label className="text-[11px] font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wide">
                  Topic / Exam Subject Focus
                </label>
                <input
                  type="text"
                  value={topicInput}
                  onChange={(e) => setTopicInput(e.target.value)}
                  placeholder="e.g. TCP Handshake, Binary Trees, SQL ACID properties..."
                  className="w-full px-3 py-2 text-xs font-semibold rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:outline-hidden focus:ring-2 focus:ring-purple-500"
                  required
                />
              </div>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
              <div className="flex-1">
                <input
                  type="text"
                  value={customNotes}
                  onChange={(e) => setCustomNotes(e.target.value)}
                  placeholder="Optional custom lecture notes / hints to emphasize in cards..."
                  className="w-full px-3 py-1.5 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:outline-hidden"
                />
              </div>

              <button
                type="submit"
                disabled={isLoading || !topicInput.trim()}
                className="px-5 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 disabled:opacity-50 text-white font-bold text-xs shadow-md shadow-purple-600/20 transition-all flex items-center justify-center gap-1.5 cursor-pointer"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Synthesizing Cards...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" />
                    <span>Generate AI Deck & Quiz</span>
                  </>
                )}
              </button>
            </div>
          </form>

          {/* 2. Loading State */}
          {isLoading && (
            <div className="p-10 rounded-2xl bg-purple-50/40 dark:bg-purple-950/20 border border-dashed border-purple-200 dark:border-purple-800 text-center space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-purple-100 dark:bg-purple-900/50 text-purple-600 dark:text-purple-300 flex items-center justify-center mx-auto animate-bounce">
                <Brain className="w-6 h-6" />
              </div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                Generating high-yield active recall cards for "{topicInput}"...
              </h3>
            </div>
          )}

          {/* 3. Generated Cards / Quiz Display */}
          {deckData && !isLoading && (
            <div className="space-y-4">
              {/* Segmented Mode Selector */}
              <div className="flex items-center justify-between">
                <div className="flex items-center p-1 bg-slate-100 dark:bg-slate-800 rounded-xl text-xs font-bold">
                  <button
                    onClick={() => setActiveMode('flashcards')}
                    className={`px-4 py-1.5 rounded-lg transition-all cursor-pointer ${
                      activeMode === 'flashcards'
                        ? 'bg-white dark:bg-slate-700 text-purple-600 dark:text-purple-300 shadow-xs'
                        : 'text-slate-500 dark:text-slate-400'
                    }`}
                  >
                    Active Recall Cards ({cards.length})
                  </button>
                  <button
                    onClick={() => setActiveMode('quiz')}
                    className={`px-4 py-1.5 rounded-lg transition-all cursor-pointer ${
                      activeMode === 'quiz'
                        ? 'bg-white dark:bg-slate-700 text-purple-600 dark:text-purple-300 shadow-xs'
                        : 'text-slate-500 dark:text-slate-400'
                    }`}
                  >
                    Interactive Quiz ({quiz.length})
                  </button>
                </div>

                <div className="flex items-center gap-2 text-xs">
                  <span className="text-slate-400 font-medium">Mastery:</span>
                  <span className="font-bold text-emerald-600 dark:text-emerald-400">
                    {masteredCount} / {cards.length} cards
                  </span>
                </div>
              </div>

              {/* MODE 1: FLASHCARDS VIEW */}
              {activeMode === 'flashcards' && currentCard && (
                <div className="space-y-4">
                  {/* Card Container with Flip Animation */}
                  <div
                    onClick={() => setIsFlipped(!isFlipped)}
                    className="cursor-pointer group relative min-h-[220px] sm:min-h-[260px] p-6 rounded-3xl bg-gradient-to-br from-white via-slate-50/60 to-purple-50/30 dark:from-slate-800 dark:via-slate-800/80 dark:to-purple-950/20 border-2 border-purple-200/80 dark:border-purple-800/80 shadow-md flex flex-col justify-between transition-all hover:border-purple-400 dark:hover:border-purple-600"
                  >
                    {/* Top Card Bar */}
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-extrabold text-purple-600 dark:text-purple-400 uppercase tracking-wider text-[10px] px-2 py-0.5 rounded-md bg-purple-50 dark:bg-purple-950 border border-purple-200 dark:border-purple-800">
                        Card {currentCardIndex + 1} of {cards.length} • {currentCard.difficulty || 'Core'}
                      </span>
                      <span className="text-[11px] font-semibold text-slate-400 flex items-center gap-1 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">
                        <RotateCw className="w-3.5 h-3.5" />
                        <span>Click to flip ({isFlipped ? 'Answer' : 'Question'})</span>
                      </span>
                    </div>

                    {/* Content */}
                    <div className="py-4 text-center space-y-2">
                      {!isFlipped ? (
                        <div>
                          <span className="text-[11px] font-bold text-slate-400 uppercase tracking-widest block mb-2">
                            Prompt / Question:
                          </span>
                          <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-slate-100 leading-relaxed max-w-xl mx-auto">
                            {currentCard.front}
                          </h3>
                        </div>
                      ) : (
                        <div className="animate-in fade-in duration-150">
                          <span className="text-[11px] font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-widest block mb-2">
                            Core Answer & Intuition:
                          </span>
                          <p className="text-sm sm:text-base font-semibold text-slate-800 dark:text-slate-200 leading-relaxed max-w-xl mx-auto">
                            {currentCard.back}
                          </p>
                        </div>
                      )}
                    </div>

                    {/* Bottom Hint Bar */}
                    <div className="flex items-center justify-between text-xs pt-2 border-t border-slate-100 dark:border-slate-700/60">
                      {currentCard.hint ? (
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setShowHint(!showHint);
                          }}
                          className="text-[11px] font-semibold text-purple-600 dark:text-purple-400 flex items-center gap-1 hover:underline cursor-pointer"
                        >
                          <Lightbulb className="w-3.5 h-3.5" />
                          <span>{showHint ? `Hint: ${currentCard.hint}` : 'Show Memory Hint'}</span>
                        </button>
                      ) : <div />}

                      <span className="text-[11px] font-medium text-slate-400">
                        {cardRatings[currentCard.id] ? `Rated: ${cardRatings[currentCard.id]}` : 'Unrated'}
                      </span>
                    </div>
                  </div>

                  {/* Spaced Repetition Rating Buttons */}
                  <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-1">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => {
                          if (currentCardIndex > 0) {
                            setCurrentCardIndex(currentCardIndex - 1);
                            setIsFlipped(false);
                            setShowHint(false);
                          }
                        }}
                        disabled={currentCardIndex === 0}
                        className="p-2 rounded-xl border border-slate-200 dark:border-slate-700 disabled:opacity-30 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => {
                          if (currentCardIndex < cards.length - 1) {
                            setCurrentCardIndex(currentCardIndex + 1);
                            setIsFlipped(false);
                            setShowHint(false);
                          }
                        }}
                        disabled={currentCardIndex === cards.length - 1}
                        className="p-2 rounded-xl border border-slate-200 dark:border-slate-700 disabled:opacity-30 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="flex items-center gap-2 w-full sm:w-auto">
                      <button
                        onClick={() => handleRateCard('hard')}
                        className="flex-1 sm:flex-initial px-3.5 py-2 rounded-xl bg-rose-50 dark:bg-rose-950/60 border border-rose-200 dark:border-rose-800 text-rose-700 dark:text-rose-300 font-bold text-xs hover:bg-rose-100 transition-colors cursor-pointer"
                      >
                        Hard / Review Again
                      </button>
                      <button
                        onClick={() => handleRateCard('good')}
                        className="flex-1 sm:flex-initial px-3.5 py-2 rounded-xl bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800 text-blue-700 dark:text-blue-300 font-bold text-xs hover:bg-blue-100 transition-colors cursor-pointer"
                      >
                        Good
                      </button>
                      <button
                        onClick={() => handleRateCard('easy')}
                        className="flex-1 sm:flex-initial px-3.5 py-2 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300 font-bold text-xs hover:bg-emerald-100 transition-colors cursor-pointer"
                      >
                        Easy / Mastered
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* MODE 2: QUIZ VIEW */}
              {activeMode === 'quiz' && (
                <div className="space-y-4">
                  {quiz.map((q, qIdx) => {
                    const selected = selectedAnswers[q.id];
                    const isCorrect = submittedQuiz && selected === q.correctIndex;
                    const isWrong = submittedQuiz && selected !== undefined && selected !== q.correctIndex;

                    return (
                      <div
                        key={q.id || qIdx}
                        className={`p-4 sm:p-5 rounded-2xl border transition-all ${
                          submittedQuiz
                            ? isCorrect
                              ? 'bg-emerald-50/50 dark:bg-emerald-950/30 border-emerald-300 dark:border-emerald-700'
                              : 'bg-rose-50/40 dark:bg-rose-950/20 border-rose-300 dark:border-rose-700'
                            : 'bg-white dark:bg-slate-800/80 border-slate-200 dark:border-slate-700'
                        }`}
                      >
                        <div className="flex items-start gap-2 mb-3">
                          <span className="w-6 h-6 rounded-lg bg-purple-100 dark:bg-purple-900/60 text-purple-700 dark:text-purple-300 font-extrabold text-xs flex items-center justify-center shrink-0">
                            {qIdx + 1}
                          </span>
                          <h4 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-slate-100">
                            {q.question}
                          </h4>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {q.options?.map((opt, optIdx) => {
                            const isThisSelected = selected === optIdx;
                            const isThisCorrect = submittedQuiz && optIdx === q.correctIndex;

                            return (
                              <button
                                key={optIdx}
                                type="button"
                                onClick={() => {
                                  if (!submittedQuiz) {
                                    setSelectedAnswers((prev) => ({ ...prev, [q.id]: optIdx }));
                                  }
                                }}
                                className={`p-3 rounded-xl text-left text-xs font-semibold transition-all border cursor-pointer ${
                                  isThisCorrect
                                    ? 'bg-emerald-100 dark:bg-emerald-900/80 border-emerald-500 text-emerald-950 dark:text-emerald-100'
                                    : isThisSelected && isWrong
                                    ? 'bg-rose-100 dark:bg-rose-900/80 border-rose-500 text-rose-950 dark:text-rose-100'
                                    : isThisSelected
                                    ? 'bg-purple-100 dark:bg-purple-950 border-purple-500 text-purple-900 dark:text-purple-200'
                                    : 'bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100'
                                }`}
                              >
                                <span>{String.fromCharCode(65 + optIdx)}. {opt}</span>
                              </button>
                            );
                          })}
                        </div>

                        {submittedQuiz && q.explanation && (
                          <div className="mt-3 p-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-[11px] text-slate-600 dark:text-slate-400">
                            <span className="font-bold text-purple-600 dark:text-purple-400">Explanation: </span>
                            <span>{q.explanation}</span>
                          </div>
                        )}
                      </div>
                    );
                  })}

                  {/* Submit / Results Bar */}
                  <div className="p-4 rounded-2xl bg-slate-100 dark:bg-slate-800/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    {!submittedQuiz ? (
                      <button
                        onClick={() => setSubmittedQuiz(true)}
                        className="px-6 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs shadow-md transition-colors cursor-pointer"
                      >
                        Grade & Submit Quiz
                      </button>
                    ) : (
                      <div className="flex items-center gap-3">
                        <Award className="w-5 h-5 text-amber-500" />
                        <span className="text-xs font-bold text-slate-900 dark:text-slate-100">
                          Your Score: {calculateQuizScore().score} / {calculateQuizScore().total} ({calculateQuizScore().percent}%)
                        </span>
                        <button
                          onClick={() => {
                            setSubmittedQuiz(false);
                            setSelectedAnswers({});
                          }}
                          className="px-3 py-1 rounded-lg border border-slate-300 dark:border-slate-600 text-xs font-semibold hover:bg-white dark:hover:bg-slate-700 cursor-pointer"
                        >
                          Retake Quiz
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 text-xs font-bold rounded-xl bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 hover:opacity-90 transition-opacity cursor-pointer"
          >
            Done Practicing
          </button>
        </div>
      </div>
    </div>
  );
};
