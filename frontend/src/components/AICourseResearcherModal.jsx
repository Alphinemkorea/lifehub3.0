import React, { useState } from 'react';
import {
  Sparkles,
  GraduationCap,
  BookOpen,
  Clock,
  CheckCircle2,
  AlertTriangle,
  Lightbulb,
  Layers,
  ChevronDown,
  ChevronUp,
  X,
  Search,
  Plus,
  ArrowRight,
  Code2,
  Flame,
  HelpCircle,
  Send,
  Loader2,
  Check
} from 'lucide-react';

export const AICourseResearcherModal = ({
  isOpen,
  onClose,
  initialCourseName = '',
  onAddCourse,
  onAddAssignment,
  onAddStudySession,
}) => {
  const [courseInput, setCourseInput] = useState(initialCourseName || '');
  const [courseCodeInput, setCourseCodeInput] = useState('');
  const [academicLevel, setAcademicLevel] = useState('Undergraduate');
  const [focusTarget, setFocusTarget] = useState('Pass with A+ and Master Practical Skills');
  
  const [isLoading, setIsLoading] = useState(false);
  const [researchData, setResearchData] = useState(null);
  const [activeTab, setActiveTab] = useState('topics'); // 'topics' | 'roadmap' | 'exam_tips' | 'prerequisites'
  const [expandedTopicId, setExpandedTopicId] = useState(null);

  // Topic explainer AI tutor state
  const [topicQuestions, setTopicQuestions] = useState({});
  const [topicExplanations, setTopicExplanations] = useState({});
  const [isExplainingTopic, setIsExplainingTopic] = useState({});

  // Import feedback state
  const [importedStatus, setImportedStatus] = useState({
    course: false,
    assignments: false,
    sessions: false,
    all: false,
  });

  const popularCourses = [
    'Computer Networks',
    'Data Structures & Algorithms',
    'Database Systems (SQL & ACID)',
    'Machine Learning & Neural Networks',
    'Linear Algebra & Calculus',
    'Microeconomics & Market Analysis',
    'Biochemistry & Molecular Biology',
    'Operating Systems & Concurrency'
  ];

  const handleResearchSubmit = async (e, overrideName) => {
    if (e) e.preventDefault();
    const nameToUse = overrideName || courseInput;
    if (!nameToUse.trim()) return;

    setIsLoading(true);
    setResearchData(null);
    setImportedStatus({ course: false, assignments: false, sessions: false, all: false });

    try {
      const res = await fetch('/api/ai/course-research', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          courseName: nameToUse.trim(),
          courseCode: courseCodeInput.trim(),
          level: academicLevel,
          focusTarget,
        }),
      });

      const json = await res.json();
      if (json.status === 'ok' && json.data) {
        setResearchData(json.data);
        if (json.data.topicAreas?.length > 0) {
          setExpandedTopicId(json.data.topicAreas[0].id);
        }
      }
    } catch (err) {
      console.error('Course research failed:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleExplainTopic = async (topic) => {
    const topicId = topic.id;
    const userCustomQ = topicQuestions[topicId] || 'Can you explain the core concepts of this topic with an intuitive analogy and concrete practical example?';

    setIsExplainingTopic((prev) => ({ ...prev, [topicId]: true }));

    try {
      const res = await fetch('/api/ai/course-topic-help', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          courseName: researchData?.courseName || courseInput,
          topicTitle: topic.title,
          question: userCustomQ,
        }),
      });

      const json = await res.json();
      if (json.status === 'ok' && json.help) {
        setTopicExplanations((prev) => ({ ...prev, [topicId]: json.help }));
      }
    } catch (err) {
      console.error('Topic explanation failed:', err);
    } finally {
      setIsExplainingTopic((prev) => ({ ...prev, [topicId]: false }));
    }
  };

  // 1-Click Import Actions
  const handleImportCourseOnly = () => {
    if (!researchData || !onAddCourse) return;
    onAddCourse({
      name: researchData.courseName,
      code: researchData.courseCode || 'CRS-101',
      currentModule: researchData.topicAreas?.[0]?.title || 'Core Foundations',
      grade: 'A',
      progress: 0,
      status: 'active',
    });
    setImportedStatus((prev) => ({ ...prev, course: true }));
  };

  const handleImportAssignmentsOnly = () => {
    if (!researchData || !onAddAssignment) return;
    const asgs = researchData.suggestedAssignments || [];
    asgs.forEach((asg, idx) => {
      const targetDate = new Date();
      targetDate.setDate(targetDate.getDate() + (asg.dueDateOffsetDays || (idx + 1) * 7));
      onAddAssignment({
        title: asg.title,
        courseName: researchData.courseName,
        dueDate: targetDate.toISOString().split('T')[0],
        priority: asg.priority || 'high',
        status: 'in_progress',
      });
    });
    setImportedStatus((prev) => ({ ...prev, assignments: true }));
  };

  const handleImportStudySessionsOnly = () => {
    if (!researchData || !onAddStudySession) return;
    const sessions = researchData.suggestedStudySessions || [];
    sessions.forEach((s) => {
      onAddStudySession({
        topic: s.topic,
        courseName: researchData.courseName,
        durationMinutes: s.durationMinutes || 45,
        rating: 5,
        date: new Date().toISOString().split('T')[0],
      });
    });
    setImportedStatus((prev) => ({ ...prev, sessions: true }));
  };

  const handleImportAll = () => {
    handleImportCourseOnly();
    handleImportAssignmentsOnly();
    handleImportStudySessionsOnly();
    setImportedStatus({ course: true, assignments: true, sessions: true, all: true });
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-xs overflow-y-auto">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl w-full max-w-4xl max-h-[92vh] flex flex-col shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-150">
        {/* Modal Header */}
        <div className="flex items-center justify-between p-4 sm:p-5 border-b border-slate-100 dark:border-slate-800 bg-gradient-to-r from-blue-50/50 via-indigo-50/30 to-transparent dark:from-blue-950/30 dark:via-indigo-950/20 dark:to-transparent">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-blue-600 dark:bg-blue-500 text-white flex items-center justify-center font-bold shadow-md shadow-blue-500/20">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-slate-100">
                  AI Course Researcher & Syllabus Architect
                </h2>
                <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-blue-100 dark:bg-blue-950/80 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800">
                  LifeHub Study AI
                </span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Input any course to research its core pillars, topic focus areas, prerequisites & exam strategies
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-4 sm:p-6 overflow-y-auto space-y-5 flex-1">
          {/* 1. Course Input Form */}
          <form onSubmit={handleResearchSubmit} className="space-y-3 bg-slate-50 dark:bg-slate-800/40 p-4 rounded-2xl border border-slate-200/80 dark:border-slate-700/60">
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
              {/* Course Name */}
              <div className="sm:col-span-6 space-y-1">
                <label className="text-[11px] font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wide">
                  Course Title / Subject
                </label>
                <div className="relative">
                  <BookOpen className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={courseInput}
                    onChange={(e) => setCourseInput(e.target.value)}
                    placeholder="e.g. Computer Networks, Calculus II, Macroeconomics..."
                    className="w-full pl-9 pr-3 py-2 text-xs font-semibold rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:outline-hidden focus:ring-2 focus:ring-blue-500"
                    required
                  />
                </div>
              </div>

              {/* Course Code */}
              <div className="sm:col-span-3 space-y-1">
                <label className="text-[11px] font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wide">
                  Course Code (Optional)
                </label>
                <input
                  type="text"
                  value={courseCodeInput}
                  onChange={(e) => setCourseCodeInput(e.target.value)}
                  placeholder="e.g. CS-305, MATH-201"
                  className="w-full px-3 py-2 text-xs font-semibold rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:outline-hidden focus:ring-2 focus:ring-blue-500"
                />
              </div>

              {/* Academic Level */}
              <div className="sm:col-span-3 space-y-1">
                <label className="text-[11px] font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wide">
                  Academic Level
                </label>
                <select
                  value={academicLevel}
                  onChange={(e) => setAcademicLevel(e.target.value)}
                  className="w-full px-3 py-2 text-xs font-semibold rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:outline-hidden focus:ring-2 focus:ring-blue-500"
                >
                  <option value="Undergraduate">Undergraduate</option>
                  <option value="Postgraduate / Masters">Postgraduate</option>
                  <option value="High School / AP">High School / AP</option>
                  <option value="Self-Taught / Professional">Self-Taught / Cert</option>
                </select>
              </div>
            </div>

            {/* Target Focus & Submit Button */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
              <div className="flex-1 space-y-1">
                <label className="text-[11px] font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wide">
                  Your Primary Study Goal / Focus
                </label>
                <select
                  value={focusTarget}
                  onChange={(e) => setFocusTarget(e.target.value)}
                  className="w-full px-3 py-2 text-xs font-semibold rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:outline-hidden focus:ring-2 focus:ring-blue-500"
                >
                  <option value="Pass with A+ and Master Practical Skills">Pass with A+ & Master Hands-on Practical Skills</option>
                  <option value="Fast Exam Preparation & High-Yield Pitfalls">Fast Exam Revision & High-Yield Cramming</option>
                  <option value="Build Real-World Portfolio Projects">Build Real-World Portfolio Projects & Code</option>
                  <option value="Deep Theoretical First-Principles Mastery">Deep Theoretical First-Principles Mastery</option>
                </select>
              </div>

              <div className="sm:self-end">
                <button
                  type="submit"
                  disabled={isLoading || !courseInput.trim()}
                  className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white font-bold text-xs shadow-md shadow-blue-600/20 transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Researching Syllabus...</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4" />
                      <span>Research Course & Build Syllabus</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Quick Suggestions Chips */}
            <div className="pt-2 border-t border-slate-200/60 dark:border-slate-700/40 flex items-center gap-1.5 flex-wrap">
              <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mr-1">
                Quick Test Courses:
              </span>
              {popularCourses.map((cName) => (
                <button
                  key={cName}
                  type="button"
                  onClick={() => {
                    setCourseInput(cName);
                    handleResearchSubmit(null, cName);
                  }}
                  className="px-2.5 py-1 text-[11px] font-medium rounded-lg bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-700/60 hover:border-blue-400 dark:hover:border-blue-500 text-slate-700 dark:text-slate-300 transition-colors cursor-pointer"
                >
                  {cName}
                </button>
              ))}
            </div>
          </form>

          {/* 2. Loading State Animation */}
          {isLoading && (
            <div className="p-10 rounded-2xl bg-slate-50 dark:bg-slate-800/30 border border-dashed border-slate-200 dark:border-slate-800 text-center space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-blue-100 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 flex items-center justify-center mx-auto animate-bounce">
                <GraduationCap className="w-6 h-6" />
              </div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                AI Curriculum Intelligence is analyzing "{courseInput}"...
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 max-w-md mx-auto">
                Researching standard university syllabus, modularizing topic areas, identifying common exam pitfalls, and generating actionable study milestones.
              </p>
            </div>
          )}

          {/* 3. Researched Course Data View */}
          {researchData && !isLoading && (
            <div className="space-y-5 animate-in fade-in duration-200">
              {/* Overview & Key Stats Banner */}
              <div className="bg-gradient-to-br from-blue-500/10 via-indigo-500/5 to-transparent border border-blue-200/80 dark:border-blue-800/60 rounded-2xl p-4 sm:p-5 space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-extrabold px-2.5 py-0.5 rounded-md bg-blue-600 text-white uppercase tracking-wider">
                        {researchData.courseCode || 'CRS-101'}
                      </span>
                      <span className="text-xs font-bold text-blue-700 dark:text-blue-300">
                        {researchData.difficultyLevel} Level
                      </span>
                      <span className="text-xs text-slate-400 dark:text-slate-500">•</span>
                      <span className="text-xs font-semibold text-slate-600 dark:text-slate-300 flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" />
                        ~{researchData.estimatedTotalHours}h total study
                      </span>
                    </div>
                    <h3 className="text-base sm:text-xl font-extrabold text-slate-900 dark:text-slate-100 mt-1">
                      {researchData.courseName}
                    </h3>
                  </div>

                  {/* 1-Click Import Hub */}
                  <div className="flex items-center gap-2 flex-wrap">
                    <button
                      onClick={handleImportAll}
                      className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all shadow-md flex items-center gap-1.5 cursor-pointer ${
                        importedStatus.all
                          ? 'bg-emerald-600 text-white'
                          : 'bg-slate-900 hover:bg-slate-800 dark:bg-blue-600 dark:hover:bg-blue-500 text-white'
                      }`}
                    >
                      {importedStatus.all ? (
                        <>
                          <Check className="w-4 h-4" />
                          <span>Imported to LifeHub!</span>
                        </>
                      ) : (
                        <>
                          <Sparkles className="w-4 h-4" />
                          <span>1-Click Import All</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                  {researchData.overview}
                </p>

                {/* Key Outcomes */}
                {researchData.keyOutcomes?.length > 0 && (
                  <div className="pt-2 border-t border-blue-200/50 dark:border-blue-900/40">
                    <h4 className="text-[11px] font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1.5">
                      Core Learning Outcomes:
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                      {researchData.keyOutcomes.map((outcome, idx) => (
                        <div key={idx} className="flex items-start gap-2 text-xs text-slate-600 dark:text-slate-300">
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                          <span className="leading-snug">{outcome}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Segmented Navigation Tabs */}
              <div className="flex items-center p-1 bg-slate-100 dark:bg-slate-800/80 rounded-xl border border-slate-200/80 dark:border-slate-700/60 text-xs font-semibold">
                <button
                  onClick={() => setActiveTab('topics')}
                  className={`flex-1 py-1.5 text-center rounded-lg transition-all cursor-pointer ${
                    activeTab === 'topics'
                      ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white font-bold shadow-2xs'
                      : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
                  }`}
                >
                  Topic Focus Areas ({researchData.topicAreas?.length || 0})
                </button>
                <button
                  onClick={() => setActiveTab('roadmap')}
                  className={`flex-1 py-1.5 text-center rounded-lg transition-all cursor-pointer ${
                    activeTab === 'roadmap'
                      ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white font-bold shadow-2xs'
                      : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
                  }`}
                >
                  Study Roadmap & Milestones
                </button>
                <button
                  onClick={() => setActiveTab('exam_tips')}
                  className={`flex-1 py-1.5 text-center rounded-lg transition-all cursor-pointer ${
                    activeTab === 'exam_tips'
                      ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white font-bold shadow-2xs'
                      : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
                  }`}
                >
                  High-Yield Exam Strategy
                </button>
                <button
                  onClick={() => setActiveTab('prerequisites')}
                  className={`flex-1 py-1.5 text-center rounded-lg transition-all cursor-pointer ${
                    activeTab === 'prerequisites'
                      ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white font-bold shadow-2xs'
                      : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
                  }`}
                >
                  Prerequisites Check ({researchData.prerequisites?.length || 0})
                </button>
              </div>

              {/* TAB 1: TOPIC AREAS & AI TUTOR */}
              {activeTab === 'topics' && (
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 px-1">
                    <span>Click any topic to explore focus points, exercises, pitfalls & ask the AI Tutor:</span>
                    <button
                      onClick={handleImportCourseOnly}
                      disabled={importedStatus.course}
                      className="text-blue-600 dark:text-blue-400 hover:underline font-bold text-[11px]"
                    >
                      {importedStatus.course ? '✓ Course Added' : '+ Add Course with these Modules'}
                    </button>
                  </div>

                  {researchData.topicAreas?.map((topic, index) => {
                    const isExpanded = expandedTopicId === topic.id;
                    const explanation = topicExplanations[topic.id];
                    const isExplaining = isExplainingTopic[topic.id];

                    return (
                      <div
                        key={topic.id || index}
                        className="bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 rounded-2xl shadow-2xs overflow-hidden transition-all"
                      >
                        {/* Topic Header Card */}
                        <div
                          onClick={() => setExpandedTopicId(isExpanded ? null : topic.id)}
                          className="p-4 flex items-center justify-between gap-3 cursor-pointer hover:bg-slate-50/80 dark:hover:bg-slate-800/50 transition-colors"
                        >
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-xl bg-blue-50 dark:bg-blue-950/50 text-blue-600 dark:text-blue-400 flex items-center justify-center font-extrabold text-xs shrink-0">
                              {index + 1}
                            </div>
                            <div>
                              <div className="flex items-center gap-2">
                                <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                                  {topic.title}
                                </h4>
                                <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400">
                                  {topic.difficulty || 'Core'}
                                </span>
                              </div>
                              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                                {topic.shortDescription}
                              </p>
                            </div>
                          </div>

                          <div className="flex items-center gap-3 shrink-0">
                            <span className="text-xs font-semibold text-slate-400 dark:text-slate-500 hidden sm:inline">
                              ~{topic.estimatedHours}h
                            </span>
                            {isExpanded ? (
                              <ChevronUp className="w-4 h-4 text-slate-400" />
                            ) : (
                              <ChevronDown className="w-4 h-4 text-slate-400" />
                            )}
                          </div>
                        </div>

                        {/* Topic Expanded Details */}
                        {isExpanded && (
                          <div className="p-4 sm:p-5 pt-0 border-t border-slate-100 dark:border-slate-800 space-y-4 bg-slate-50/40 dark:bg-slate-900/40">
                            {/* Focus Points Subtopics */}
                            <div className="space-y-1.5 pt-3">
                              <h5 className="text-[11px] font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
                                <Layers className="w-3.5 h-3.5 text-blue-500" />
                                <span>Specific Topics & Focus Points to Master:</span>
                              </h5>
                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                                {topic.focusPoints?.map((pt, pIdx) => (
                                  <div
                                    key={pIdx}
                                    className="p-2.5 rounded-xl bg-white dark:bg-slate-800/80 border border-slate-200/80 dark:border-slate-700 text-xs text-slate-700 dark:text-slate-200 font-medium flex items-start gap-2"
                                  >
                                    <span className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-1.5 shrink-0" />
                                    <span>{pt}</span>
                                  </div>
                                ))}
                              </div>
                            </div>

                            {/* Key Mental Models / Formulas */}
                            {topic.keyMentalModels?.length > 0 && (
                              <div className="p-3 rounded-xl bg-indigo-50/60 dark:bg-indigo-950/40 border border-indigo-200/60 dark:border-indigo-800/50 space-y-1">
                                <span className="text-[10px] font-extrabold text-indigo-700 dark:text-indigo-300 uppercase tracking-wider flex items-center gap-1">
                                  <Lightbulb className="w-3.5 h-3.5" />
                                  <span>Core Mental Model / Governing Principle</span>
                                </span>
                                <p className="text-xs font-semibold text-indigo-900 dark:text-indigo-200">
                                  {topic.keyMentalModels.join(' • ')}
                                </p>
                              </div>
                            )}

                            {/* Practical Exercise & Exam Pitfall */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                              {topic.practicalExercise && (
                                <div className="p-3 rounded-xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 space-y-1">
                                  <span className="text-[10px] font-bold text-emerald-700 dark:text-emerald-400 uppercase tracking-wider flex items-center gap-1">
                                    <Code2 className="w-3.5 h-3.5" />
                                    <span>Hands-on Practical Exercise</span>
                                  </span>
                                  <p className="text-xs text-slate-600 dark:text-slate-300">
                                    {topic.practicalExercise}
                                  </p>
                                </div>
                              )}

                              {topic.examPitfall && (
                                <div className="p-3 rounded-xl bg-rose-50/60 dark:bg-rose-950/40 border border-rose-200/60 dark:border-rose-800/50 space-y-1">
                                  <span className="text-[10px] font-bold text-rose-700 dark:text-rose-400 uppercase tracking-wider flex items-center gap-1">
                                    <AlertTriangle className="w-3.5 h-3.5" />
                                    <span>Frequent Exam Mistake / Trap</span>
                                  </span>
                                  <p className="text-xs text-rose-900 dark:text-rose-200">
                                    {topic.examPitfall}
                                  </p>
                                </div>
                              )}
                            </div>

                            {/* AI TUTOR INTERACTIVE EXPLAINER */}
                            <div className="pt-2 border-t border-slate-200/60 dark:border-slate-700/60 space-y-3">
                              <div className="flex items-center justify-between">
                                <div className="flex items-center gap-1.5 text-xs font-bold text-purple-700 dark:text-purple-400">
                                  <Sparkles className="w-4 h-4" />
                                  <span>AI Study Tutor for "{topic.title}"</span>
                                </div>

                                {!explanation && (
                                  <button
                                    onClick={() => handleExplainTopic(topic)}
                                    disabled={isExplaining}
                                    className="px-3 py-1.5 rounded-xl bg-purple-600 hover:bg-purple-500 disabled:opacity-50 text-white font-bold text-[11px] transition-colors flex items-center gap-1.5 cursor-pointer"
                                  >
                                    {isExplaining ? (
                                      <>
                                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                                        <span>Explaining...</span>
                                      </>
                                    ) : (
                                      <>
                                        <span>Explain this Topic Simply</span>
                                        <ArrowRight className="w-3.5 h-3.5" />
                                      </>
                                    )}
                                  </button>
                                )}
                              </div>

                              {/* Render AI Explanation Card if fetched */}
                              {explanation && (
                                <div className="p-4 rounded-2xl bg-purple-50/70 dark:bg-purple-950/40 border border-purple-200/80 dark:border-purple-800/60 space-y-3 animate-in fade-in duration-150">
                                  <div className="space-y-1">
                                    <h6 className="text-[11px] font-bold text-purple-900 dark:text-purple-200 uppercase tracking-wide">
                                      Core Intuition:
                                    </h6>
                                    <p className="text-xs text-slate-800 dark:text-slate-200 leading-relaxed">
                                      {explanation.explanation}
                                    </p>
                                  </div>

                                  {explanation.analogy && (
                                    <div className="p-2.5 rounded-xl bg-white dark:bg-slate-900 border border-purple-200/60 dark:border-purple-800/50">
                                      <span className="text-[10px] font-extrabold text-purple-700 dark:text-purple-300 uppercase tracking-wider block mb-0.5">
                                        💡 Intuitive Real-World Analogy:
                                      </span>
                                      <p className="text-xs text-slate-700 dark:text-slate-300 italic">
                                        "{explanation.analogy}"
                                      </p>
                                    </div>
                                  )}

                                  {explanation.practicalExample && (
                                    <div className="space-y-1">
                                      <span className="text-[10px] font-bold text-purple-900 dark:text-purple-200 uppercase tracking-wide">
                                        Step-by-Step Practical Application:
                                      </span>
                                      <p className="text-xs text-slate-700 dark:text-slate-300 font-mono bg-white dark:bg-slate-900 p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 text-[11px]">
                                        {explanation.practicalExample}
                                      </p>
                                    </div>
                                  )}

                                  {/* Self Test Questions */}
                                  {explanation.selfTestQuestions?.length > 0 && (
                                    <div className="pt-2 border-t border-purple-200/50 dark:border-purple-900/40 space-y-2">
                                      <span className="text-[10px] font-bold text-purple-900 dark:text-purple-200 uppercase tracking-wide">
                                        Quick Self-Test Questions:
                                      </span>
                                      {explanation.selfTestQuestions.map((q, qIdx) => (
                                        <div key={qIdx} className="text-xs space-y-0.5">
                                          <p className="font-semibold text-slate-800 dark:text-slate-200">
                                            Q{qIdx + 1}: {q.question}
                                          </p>
                                          <p className="text-[11px] text-emerald-700 dark:text-emerald-400 font-medium">
                                            Answer: {q.answer}
                                          </p>
                                        </div>
                                      ))}
                                    </div>
                                  )}
                                </div>
                              )}
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}

              {/* TAB 2: ROADMAP & SUGGESTED ASSIGNMENTS */}
              {activeTab === 'roadmap' && (
                <div className="space-y-4">
                  {/* Study Roadmap Timeline */}
                  <div className="bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 rounded-2xl p-4 sm:p-5 shadow-2xs space-y-3">
                    <h4 className="text-xs font-bold text-slate-900 dark:text-slate-100 uppercase tracking-wide flex items-center gap-2">
                      <Clock className="w-4 h-4 text-blue-600" />
                      <span>Sprint-by-Sprint Study Progression</span>
                    </h4>
                    <div className="space-y-2.5">
                      {researchData.studyRoadmap?.map((phase, pIdx) => (
                        <div
                          key={pIdx}
                          className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs"
                        >
                          <div>
                            <span className="text-[10px] font-bold text-blue-600 dark:text-blue-400 uppercase tracking-wider block">
                              {phase.phase}
                            </span>
                            <span className="font-semibold text-slate-900 dark:text-slate-100">
                              {phase.focus}
                            </span>
                          </div>
                          <span className="px-2.5 py-1 rounded-md bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 font-medium text-[11px] shrink-0">
                            🎯 {phase.deliverable}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Suggested Assignments & Milestones */}
                  <div className="bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 rounded-2xl p-4 sm:p-5 shadow-2xs space-y-3">
                    <div className="flex items-center justify-between">
                      <h4 className="text-xs font-bold text-slate-900 dark:text-slate-100 uppercase tracking-wide flex items-center gap-2">
                        <BookOpen className="w-4 h-4 text-indigo-600" />
                        <span>Recommended Practice Assignments</span>
                      </h4>
                      <button
                        onClick={handleImportAssignmentsOnly}
                        disabled={importedStatus.assignments}
                        className="text-xs text-indigo-600 dark:text-indigo-400 font-bold hover:underline"
                      >
                        {importedStatus.assignments ? '✓ Assignments Added' : '+ Add to Academic Assignments'}
                      </button>
                    </div>
                    <div className="space-y-2">
                      {researchData.suggestedAssignments?.map((asg, aIdx) => (
                        <div
                          key={aIdx}
                          className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700 flex items-start justify-between gap-3 text-xs"
                        >
                          <div className="space-y-0.5">
                            <span className="font-bold text-slate-900 dark:text-slate-100">
                              {asg.title}
                            </span>
                            <p className="text-slate-500 dark:text-slate-400 text-[11px]">
                              {asg.description}
                            </p>
                          </div>
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 border border-indigo-200/60 dark:border-indigo-800/40 shrink-0">
                            Due in ~{asg.dueDateOffsetDays}d
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 3: HIGH-YIELD EXAM STRATEGY */}
              {activeTab === 'exam_tips' && (
                <div className="bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 rounded-2xl p-4 sm:p-5 shadow-2xs space-y-4">
                  <h4 className="text-xs font-bold text-slate-900 dark:text-slate-100 uppercase tracking-wide flex items-center gap-2">
                    <Flame className="w-4 h-4 text-amber-500" />
                    <span>High-Yield Revision Tactics & Traps to Avoid</span>
                  </h4>
                  <div className="space-y-3">
                    {researchData.highYieldExamTips?.map((tipObj, tIdx) => (
                      <div
                        key={tIdx}
                        className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700 space-y-2 text-xs"
                      >
                        <div className="flex items-start gap-2 text-slate-800 dark:text-slate-200">
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                          <div>
                            <span className="font-bold">Winning Strategy: </span>
                            <span>{tipObj.tip}</span>
                          </div>
                        </div>

                        {tipObj.commonPitfall && (
                          <div className="flex items-start gap-2 text-rose-700 dark:text-rose-400 pl-6 border-t border-slate-200 dark:border-slate-700/60 pt-2 text-[11px]">
                            <AlertTriangle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                            <div>
                              <span className="font-bold">Pitfall: </span>
                              <span>{tipObj.commonPitfall}</span>
                            </div>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* TAB 4: PREREQUISITES CHECK */}
              {activeTab === 'prerequisites' && (
                <div className="bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 rounded-2xl p-4 sm:p-5 shadow-2xs space-y-3">
                  <h4 className="text-xs font-bold text-slate-900 dark:text-slate-100 uppercase tracking-wide flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-blue-600" />
                    <span>Foundations Checklist Before Week 1</span>
                  </h4>
                  <div className="space-y-2.5">
                    {researchData.prerequisites?.map((prereq, pIdx) => (
                      <div
                        key={pIdx}
                        className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700 text-xs space-y-1"
                      >
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-slate-900 dark:text-slate-100">
                            {prereq.name}
                          </span>
                        </div>
                        <p className="text-slate-600 dark:text-slate-400 text-[11px]">
                          {prereq.explanation}
                        </p>
                        {prereq.masteryTip && (
                          <p className="text-[11px] font-semibold text-blue-600 dark:text-blue-400 pt-1">
                            💡 Refresher Tip: {prereq.masteryTip}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="p-4 border-t border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 flex items-center justify-between">
          <button
            onClick={onClose}
            className="px-4 py-2 text-xs font-bold text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 transition-colors cursor-pointer"
          >
            Close
          </button>

          {researchData && (
            <button
              onClick={handleImportAll}
              className="px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs shadow-md shadow-blue-600/20 transition-all flex items-center gap-1.5 cursor-pointer"
            >
              <Sparkles className="w-4 h-4" />
              <span>{importedStatus.all ? 'All Saved in Education Hub!' : 'Save & Import to Education Hub'}</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
