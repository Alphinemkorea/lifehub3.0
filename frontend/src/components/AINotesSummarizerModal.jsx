import React, { useState } from 'react';
import {
  FileText,
  Sparkles,
  BookOpen,
  CheckCircle2,
  AlertTriangle,
  Lightbulb,
  Copy,
  Check,
  X,
  Loader2,
  Layers,
  HelpCircle
} from 'lucide-react';

export const AINotesSummarizerModal = ({
  isOpen,
  onClose,
  courses = [],
  initialCourse = '',
}) => {
  const [selectedCourse, setSelectedCourse] = useState(initialCourse || courses[0]?.name || 'Computer Science');
  const [topicTitle, setTopicTitle] = useState('');
  const [notesText, setNotesText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [summaryData, setSummaryData] = useState(null);
  const [copied, setCopied] = useState(false);

  const sampleNotes = `Lecture 4: Transport Layer & TCP Congestion Control
Key Concept: The transport layer provides logical communication between application processes running on different hosts.
TCP guarantees reliable, ordered byte streams using sequence numbers, ACKs, and timeouts.
Flow Control: Prevents sender from overwhelming receiver buffer using rwnd (receive window advertised in TCP header).
Congestion Control: Prevents sender from overwhelming network routers using cwnd (congestion window).
AIMD: Additive Increase Multiplicative Decrease. When no packet loss occurs, cwnd += 1 MSS per RTT. When loss is detected via 3 duplicate ACKs, cwnd is halved. When loss is detected via timeout, cwnd drops to 1 MSS (Slow Start).
Slow Start threshold (ssthresh) marks the transition from exponential growth to linear congestion avoidance.
Common exam trap: Confusing flow control (receiver buffer limit) with congestion control (network capacity limit).`;

  const handleSummarize = async (e) => {
    if (e) e.preventDefault();
    if (!notesText.trim()) return;

    setIsLoading(true);
    setSummaryData(null);
    setCopied(false);

    try {
      const res = await fetch('/api/ai/notes-summarizer', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          courseName: selectedCourse,
          topicTitle: topicTitle.trim() || 'Lecture Notes',
          notesText: notesText.trim(),
        }),
      });

      const json = await res.json();
      if (json.status === 'ok' && json.data) {
        setSummaryData(json.data);
      }
    } catch (err) {
      console.error('Failed to summarize notes:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopyCheatsheet = () => {
    if (!summaryData) return;
    const textToCopy = `# ${summaryData.title}
Course: ${selectedCourse}

## Executive Overview
${summaryData.overview}

## Core Takeaways
${summaryData.coreTakeaways?.map(t => `- ${t}`).join('\n')}

## Key Definitions
${summaryData.keyDefinitions?.map(d => `- **${d.term}**: ${d.definition} *(Significance: ${d.significance})*`).join('\n')}

## Formulas & Invariant Rules
${summaryData.formulasAndRules?.map(f => `- **${f.name}**: ${f.rule} (${f.application})`).join('\n')}

## Exam Pitfalls
${summaryData.examTraps?.map(trap => `- ⚠️ ${trap}`).join('\n')}
`;
    navigator.clipboard?.writeText(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-xs overflow-y-auto">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl w-full max-w-3xl max-h-[92vh] flex flex-col shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-150">
        {/* Header */}
        <div className="flex items-center justify-between p-4 sm:p-5 border-b border-slate-100 dark:border-slate-800 bg-gradient-to-r from-teal-50/50 via-emerald-50/30 to-transparent dark:from-teal-950/30 dark:via-emerald-950/20 dark:to-transparent">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-teal-600 dark:bg-teal-500 text-white flex items-center justify-center font-bold shadow-md shadow-teal-500/20">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-slate-100">
                  AI Lecture Notes & Cheatsheet Summarizer
                </h2>
                <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-teal-100 dark:bg-teal-950 text-teal-700 dark:text-teal-300 border border-teal-200 dark:border-teal-800">
                  Synthesis AI
                </span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Paste raw lecture transcripts or reading notes to extract high-yield cheatsheets, definitions & traps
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
          {/* Notes Input Form */}
          <form onSubmit={handleSummarize} className="bg-slate-50 dark:bg-slate-800/40 p-4 rounded-2xl border border-slate-200/80 dark:border-slate-700/60 space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
              <div className="sm:col-span-5 space-y-1">
                <label className="text-[11px] font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wide">
                  Course
                </label>
                <select
                  value={selectedCourse}
                  onChange={(e) => setSelectedCourse(e.target.value)}
                  className="w-full px-3 py-2 text-xs font-semibold rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:outline-hidden focus:ring-2 focus:ring-teal-500"
                >
                  {courses.length > 0 ? (
                    courses.map((c) => (
                      <option key={c.name} value={c.name}>
                        {c.name}
                      </option>
                    ))
                  ) : (
                    <option value="Computer Science">Computer Science</option>
                  )}
                </select>
              </div>

              <div className="sm:col-span-7 space-y-1">
                <label className="text-[11px] font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wide">
                  Lecture / Chapter Topic
                </label>
                <input
                  type="text"
                  value={topicTitle}
                  onChange={(e) => setTopicTitle(e.target.value)}
                  placeholder="e.g. TCP Congestion Control, Chapter 4 Dynamic Programming..."
                  className="w-full px-3 py-2 text-xs font-semibold rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:outline-hidden focus:ring-2 focus:ring-teal-500"
                />
              </div>
            </div>

            <div className="space-y-1">
              <div className="flex justify-between items-center">
                <label className="text-[11px] font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wide">
                  Paste Notes or Lecture Content
                </label>
                <button
                  type="button"
                  onClick={() => {
                    setTopicTitle('Transport Layer & Congestion Control');
                    setNotesText(sampleNotes);
                  }}
                  className="text-[11px] text-teal-600 dark:text-teal-400 hover:underline font-semibold cursor-pointer"
                >
                  Insert Sample Lecture Notes
                </button>
              </div>
              <textarea
                value={notesText}
                onChange={(e) => setNotesText(e.target.value)}
                placeholder="Paste lecture notes, professor slides, textbook excerpts or transcripts here..."
                rows={5}
                className="w-full p-3 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:outline-hidden focus:ring-2 focus:ring-teal-500 font-sans leading-relaxed"
                required
              />
            </div>

            <div className="flex justify-end pt-1">
              <button
                type="submit"
                disabled={isLoading || !notesText.trim()}
                className="px-5 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-500 disabled:opacity-50 text-white font-bold text-xs shadow-md shadow-teal-600/20 transition-all flex items-center gap-1.5 cursor-pointer"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Extracting High-Yield Cheatsheet...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" />
                    <span>Synthesize Structured Cheatsheet</span>
                  </>
                )}
              </button>
            </div>
          </form>

          {/* Loading state */}
          {isLoading && (
            <div className="p-10 rounded-2xl bg-teal-50/40 dark:bg-teal-950/20 border border-dashed border-teal-200 dark:border-teal-800 text-center space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-teal-100 dark:bg-teal-900/50 text-teal-600 dark:text-teal-300 flex items-center justify-center mx-auto animate-bounce">
                <FileText className="w-6 h-6" />
              </div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                Deconstructing lecture notes into structured study modules...
              </h3>
            </div>
          )}

          {/* Summarized Cheatsheet View */}
          {summaryData && !isLoading && (
            <div className="space-y-4 animate-in fade-in duration-200">
              {/* Header Card */}
              <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-br from-teal-500/10 via-emerald-500/5 to-transparent border border-teal-200/80 dark:border-teal-800/60 space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span className="text-[10px] font-extrabold px-2.5 py-0.5 rounded-md bg-teal-600 text-white uppercase tracking-wider">
                      Study Cheatsheet
                    </span>
                    <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-slate-100 mt-1">
                      {summaryData.title}
                    </h3>
                  </div>

                  <button
                    onClick={handleCopyCheatsheet}
                    className="px-3 py-1.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 text-xs font-bold hover:bg-slate-50 flex items-center gap-1.5 transition-colors cursor-pointer shadow-xs"
                  >
                    {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copied ? 'Copied Cheatsheet!' : 'Copy Markdown'}</span>
                  </button>
                </div>

                <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                  {summaryData.overview}
                </p>
              </div>

              {/* Core Takeaways */}
              {summaryData.coreTakeaways?.length > 0 && (
                <div className="bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 rounded-2xl p-4 space-y-2">
                  <h4 className="text-xs font-bold text-slate-900 dark:text-slate-100 uppercase tracking-wide flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-teal-600" />
                    <span>Executive Takeaways</span>
                  </h4>
                  <div className="space-y-1.5">
                    {summaryData.coreTakeaways.map((t, idx) => (
                      <div key={idx} className="flex items-start gap-2 text-xs text-slate-700 dark:text-slate-300">
                        <span className="w-1.5 h-1.5 rounded-full bg-teal-500 mt-1.5 shrink-0" />
                        <span>{t}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Key Definitions */}
              {summaryData.keyDefinitions?.length > 0 && (
                <div className="bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 rounded-2xl p-4 space-y-2.5">
                  <h4 className="text-xs font-bold text-slate-900 dark:text-slate-100 uppercase tracking-wide flex items-center gap-1.5">
                    <BookOpen className="w-4 h-4 text-indigo-600" />
                    <span>Key Definitions & Technical Terminology</span>
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {summaryData.keyDefinitions.map((d, dIdx) => (
                      <div key={dIdx} className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700 space-y-1 text-xs">
                        <span className="font-bold text-slate-900 dark:text-slate-100 block">
                          {d.term}
                        </span>
                        <p className="text-slate-600 dark:text-slate-300 text-[11px]">
                          {d.definition}
                        </p>
                        {d.significance && (
                          <span className="text-[10px] font-medium text-indigo-600 dark:text-indigo-400 block pt-0.5">
                            Why it matters: {d.significance}
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Formulas and Governing Rules */}
              {summaryData.formulasAndRules?.length > 0 && (
                <div className="bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 rounded-2xl p-4 space-y-2.5">
                  <h4 className="text-xs font-bold text-slate-900 dark:text-slate-100 uppercase tracking-wide flex items-center gap-1.5">
                    <Lightbulb className="w-4 h-4 text-amber-500" />
                    <span>Governing Rules & Formulas</span>
                  </h4>
                  <div className="space-y-2">
                    {summaryData.formulasAndRules.map((f, fIdx) => (
                      <div key={fIdx} className="p-3 rounded-xl bg-amber-50/40 dark:bg-amber-950/20 border border-amber-200/60 dark:border-amber-900/40 space-y-1 text-xs">
                        <span className="font-bold text-amber-900 dark:text-amber-200 block">
                          {f.name}
                        </span>
                        <p className="font-mono text-xs font-semibold text-slate-800 dark:text-slate-200 bg-white dark:bg-slate-900 p-2 rounded-lg border border-amber-200/60 dark:border-amber-800/40">
                          {f.rule}
                        </p>
                        <p className="text-[11px] text-slate-600 dark:text-slate-400 pt-0.5">
                          Application: {f.application}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Exam Traps */}
              {summaryData.examTraps?.length > 0 && (
                <div className="p-4 rounded-2xl bg-rose-50/60 dark:bg-rose-950/30 border border-rose-200/80 dark:border-rose-800/60 space-y-2">
                  <h4 className="text-xs font-bold text-rose-900 dark:text-rose-200 uppercase tracking-wide flex items-center gap-1.5">
                    <AlertTriangle className="w-4 h-4 text-rose-600" />
                    <span>Common Exam Traps & Misconceptions</span>
                  </h4>
                  <div className="space-y-1">
                    {summaryData.examTraps.map((trap, tIdx) => (
                      <div key={tIdx} className="flex items-start gap-2 text-xs text-rose-800 dark:text-rose-300">
                        <span className="w-1.5 h-1.5 rounded-full bg-rose-500 mt-1.5 shrink-0" />
                        <span>{trap}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 flex justify-between items-center">
          <button
            onClick={onClose}
            className="px-4 py-2 text-xs font-bold text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 cursor-pointer"
          >
            Close
          </button>

          {summaryData && (
            <button
              onClick={handleCopyCheatsheet}
              className="px-5 py-2 rounded-xl bg-teal-600 hover:bg-teal-500 text-white font-bold text-xs shadow-md shadow-teal-600/20 transition-all flex items-center gap-1.5 cursor-pointer"
            >
              {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              <span>{copied ? 'Copied to Clipboard!' : 'Copy Study Cheatsheet'}</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
