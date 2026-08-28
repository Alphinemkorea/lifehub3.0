import React, { useState } from 'react';
import {
  GraduationCap,
  Sparkles,
  CheckCircle2,
  Circle,
  Plus,
  Code2,
  BookOpen,
  Clock,
  Calendar,
  ExternalLink,
  Github,
  CheckSquare,
  Square,
  Trash2,
  Layers,
  ChevronRight,
  FolderGit2,
  Brain,
  Calculator,
  FileText,
  Flame,
  Target
} from 'lucide-react';
import { AICourseResearcherModal } from './AICourseResearcherModal.jsx';
import { PomodoroStudyTimer } from './PomodoroStudyTimer.jsx';
import { AIFlashcardsModal } from './AIFlashcardsModal.jsx';
import { GPACalculatorModal } from './GPACalculatorModal.jsx';
import { AINotesSummarizerModal } from './AINotesSummarizerModal.jsx';

export const EducationModule = ({
  data,
  onToggleSubSkill,
  onAddSubSkill,
  onAddSideQuest,
  onAddAcademicCourse,
  onAddAcademicAssignment,
  onToggleAssignmentStatus,
  onAddAcademicProject,
  onAddStudySession,
}) => {
  const [activeTab, setActiveTab] = useState('courses'); // 'courses' | 'projects' | 'assignments' | 'study'

  // Modal controls
  const [showAddCourseModal, setShowAddCourseModal] = useState(false);
  const [showAddAssignmentModal, setShowAddAssignmentModal] = useState(false);
  const [showAddProjectModal, setShowAddProjectModal] = useState(false);
  const [showAddStudyModal, setShowAddStudyModal] = useState(false);
  const [showAICourseModal, setShowAICourseModal] = useState(false);
  const [aiResearchCourseName, setAiResearchCourseName] = useState('');

  // New High-Impact Academic Tool Modals
  const [showFlashcardsModal, setShowFlashcardsModal] = useState(false);
  const [flashcardCourseTarget, setFlashcardCourseTarget] = useState('');
  const [showGPAModal, setShowGPAModal] = useState(false);
  const [showNotesSummarizerModal, setShowNotesSummarizerModal] = useState(false);
  const [notesSummarizerCourseTarget, setNotesSummarizerCourseTarget] = useState('');

  // Form states
  const [courseName, setCourseName] = useState('');
  const [courseCode, setCourseCode] = useState('');
  const [currentModule, setCurrentModule] = useState('');
  const [courseGrade, setCourseGrade] = useState('A');

  const [asgTitle, setAsgTitle] = useState('');
  const [asgCourse, setAsgCourse] = useState('Software Engineering');
  const [asgDueDate, setAsgDueDate] = useState('');
  const [asgPriority, setAsgPriority] = useState('high');

  const [projTitle, setProjTitle] = useState('');
  const [projCategory, setProjCategory] = useState('Software Engineering');
  const [projTech, setProjTech] = useState('');
  const [projGithub, setProjGithub] = useState('');
  const [projDesc, setProjDesc] = useState('');

  const [studyTopic, setStudyTopic] = useState('');
  const [studyCourse, setStudyCourse] = useState('Full-Stack Development');
  const [studyDuration, setStudyDuration] = useState('45');

  const safeCourses = data?.academicCourses || [];
  const safeAssignments = data?.academicAssignments || [];
  const safeProjects = data?.academicProjects || [];
  const safeStudySessions = data?.studySessions || [];

  const totalStudyMinutes = safeStudySessions.reduce((sum, s) => sum + (s.durationMinutes || 0), 0);
  const studyHours = (totalStudyMinutes / 60).toFixed(1);
  const completedProjectsCount = safeProjects.filter((p) => p.completed).length;

  const handleCreateCourse = (e) => {
    e.preventDefault();
    if (!courseName.trim()) return;
    if (onAddAcademicCourse) {
      onAddAcademicCourse({
        name: courseName.trim(),
        code: courseCode.trim() || 'SWE-101',
        currentModule: currentModule.trim() || 'Core Foundations',
        grade: courseGrade,
        progress: 0,
        status: 'active',
      });
    }
    setCourseName('');
    setCourseCode('');
    setCurrentModule('');
    setShowAddCourseModal(false);
  };

  const handleCreateAssignment = (e) => {
    e.preventDefault();
    if (!asgTitle.trim()) return;
    if (onAddAcademicAssignment) {
      onAddAcademicAssignment({
        title: asgTitle.trim(),
        courseName: asgCourse,
        dueDate: asgDueDate || new Date().toISOString().split('T')[0],
        priority: asgPriority,
        status: 'in_progress',
      });
    }
    setAsgTitle('');
    setShowAddAssignmentModal(false);
  };

  const handleCreateProject = (e) => {
    e.preventDefault();
    if (!projTitle.trim()) return;
    if (onAddAcademicProject) {
      onAddAcademicProject({
        title: projTitle.trim(),
        category: projCategory,
        technologies: projTech.split(',').map((t) => t.trim()).filter(Boolean),
        githubUrl: projGithub.trim(),
        description: projDesc.trim(),
        completed: false,
      });
    }
    setProjTitle('');
    setProjTech('');
    setProjGithub('');
    setProjDesc('');
    setShowAddProjectModal(false);
  };

  const handleCreateStudySession = (e) => {
    e.preventDefault();
    if (!studyTopic.trim()) return;
    if (onAddStudySession) {
      onAddStudySession({
        topic: studyTopic.trim(),
        courseName: studyCourse,
        durationMinutes: parseInt(studyDuration, 10) || 45,
        rating: 5,
        date: new Date().toISOString().split('T')[0],
      });
    }
    setStudyTopic('');
    setShowAddStudyModal(false);
  };

  return (
    <div className="space-y-5 pb-10 max-w-5xl mx-auto">
      {/* 1. Header & Academic AI Suite Launchbar */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 rounded-3xl p-5 shadow-xs space-y-4 transition-colors">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 flex items-center justify-center font-bold shadow-xs">
              <GraduationCap className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100">
                  Education & Academic Suite
                </h2>
                <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-blue-50 dark:bg-blue-950 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800">
                  LifeHub University
                </span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {studyHours}h deep work logged • {completedProjectsCount} of {safeProjects.length} projects completed • {safeCourses.length} active courses
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            {activeTab === 'courses' && (
              <button
                onClick={() => setShowAddCourseModal(true)}
                className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-900 dark:bg-slate-800 hover:bg-slate-800 dark:hover:bg-slate-700 text-white font-semibold text-xs transition-colors shadow-2xs cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>Add Module</span>
              </button>
            )}
            {activeTab === 'projects' && (
              <button
                onClick={() => setShowAddProjectModal(true)}
                className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs transition-colors shadow-2xs cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>Add Project</span>
              </button>
            )}
            {activeTab === 'assignments' && (
              <button
                onClick={() => setShowAddAssignmentModal(true)}
                className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs transition-colors shadow-2xs cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>Add Assignment</span>
              </button>
            )}
            {activeTab === 'study' && (
              <button
                onClick={() => setShowAddStudyModal(true)}
                className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs transition-colors shadow-2xs cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>Log Session</span>
              </button>
            )}
          </div>
        </div>

        {/* High-Yield Academic AI Power Tools Quick Bar */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-3 border-t border-slate-100 dark:border-slate-800/80">
          <button
            onClick={() => {
              setAiResearchCourseName('');
              setShowAICourseModal(true);
            }}
            className="flex items-center gap-2 p-2.5 rounded-2xl bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-950/40 dark:to-indigo-950/40 border border-blue-200/80 dark:border-blue-800/60 text-blue-900 dark:text-blue-200 hover:border-blue-400 dark:hover:border-blue-600 transition-all text-left cursor-pointer group shadow-2xs"
          >
            <div className="w-8 h-8 rounded-xl bg-blue-600 text-white flex items-center justify-center shrink-0 shadow-xs group-hover:scale-105 transition-transform">
              <Sparkles className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <span className="text-xs font-bold block truncate">AI Syllabus</span>
              <span className="text-[10px] text-slate-500 dark:text-slate-400 block truncate">Research & import</span>
            </div>
          </button>

          <button
            onClick={() => {
              setFlashcardCourseTarget(safeCourses[0]?.name || '');
              setShowFlashcardsModal(true);
            }}
            className="flex items-center gap-2 p-2.5 rounded-2xl bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-950/40 dark:to-pink-950/40 border border-purple-200/80 dark:border-purple-800/60 text-purple-900 dark:text-purple-200 hover:border-purple-400 dark:hover:border-purple-600 transition-all text-left cursor-pointer group shadow-2xs"
          >
            <div className="w-8 h-8 rounded-xl bg-purple-600 text-white flex items-center justify-center shrink-0 shadow-xs group-hover:scale-105 transition-transform">
              <Brain className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <span className="text-xs font-bold block truncate">Flashcards & Quiz</span>
              <span className="text-[10px] text-slate-500 dark:text-slate-400 block truncate">Spaced recall</span>
            </div>
          </button>

          <button
            onClick={() => {
              setNotesSummarizerCourseTarget(safeCourses[0]?.name || '');
              setShowNotesSummarizerModal(true);
            }}
            className="flex items-center gap-2 p-2.5 rounded-2xl bg-gradient-to-r from-teal-50 to-emerald-50 dark:from-teal-950/40 dark:to-emerald-950/40 border border-teal-200/80 dark:border-teal-800/60 text-teal-900 dark:text-teal-200 hover:border-teal-400 dark:hover:border-teal-600 transition-all text-left cursor-pointer group shadow-2xs"
          >
            <div className="w-8 h-8 rounded-xl bg-teal-600 text-white flex items-center justify-center shrink-0 shadow-xs group-hover:scale-105 transition-transform">
              <FileText className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <span className="text-xs font-bold block truncate">Notes Cheatsheet</span>
              <span className="text-[10px] text-slate-500 dark:text-slate-400 block truncate">Lecture AI extract</span>
            </div>
          </button>

          <button
            onClick={() => setShowGPAModal(true)}
            className="flex items-center gap-2 p-2.5 rounded-2xl bg-gradient-to-r from-emerald-50 to-lime-50 dark:from-emerald-950/40 dark:to-lime-950/40 border border-emerald-200/80 dark:border-emerald-800/60 text-emerald-900 dark:text-emerald-200 hover:border-emerald-400 dark:hover:border-emerald-600 transition-all text-left cursor-pointer group shadow-2xs"
          >
            <div className="w-8 h-8 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0 shadow-xs group-hover:scale-105 transition-transform">
              <Calculator className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <span className="text-xs font-bold block truncate">Target GPA Math</span>
              <span className="text-[10px] text-slate-500 dark:text-slate-400 block truncate">Final exam score</span>
            </div>
          </button>
        </div>
      </div>

      {/* 2. Non-Scrolling Segmented Navigation Tabs */}
      <div className="flex items-center p-1 bg-slate-100 dark:bg-slate-800/80 rounded-2xl border border-slate-200/80 dark:border-slate-700/60 text-xs font-semibold max-w-xl">
        <button
          onClick={() => setActiveTab('courses')}
          className={`flex-1 py-2 text-center rounded-xl transition-all cursor-pointer ${
            activeTab === 'courses'
              ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white font-bold shadow-xs'
              : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
          }`}
        >
          Modules ({safeCourses.length})
        </button>
        <button
          onClick={() => setActiveTab('study')}
          className={`flex-1 py-2 text-center rounded-xl transition-all cursor-pointer ${
            activeTab === 'study'
              ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white font-bold shadow-xs'
              : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
          }`}
        >
          Deep Work & Timer ({safeStudySessions.length})
        </button>
        <button
          onClick={() => setActiveTab('assignments')}
          className={`flex-1 py-2 text-center rounded-xl transition-all cursor-pointer ${
            activeTab === 'assignments'
              ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white font-bold shadow-xs'
              : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
          }`}
        >
          Assignments ({safeAssignments.length})
        </button>
        <button
          onClick={() => setActiveTab('projects')}
          className={`flex-1 py-2 text-center rounded-xl transition-all cursor-pointer ${
            activeTab === 'projects'
              ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white font-bold shadow-xs'
              : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
          }`}
        >
          Projects ({safeProjects.length})
        </button>
      </div>

      {/* 3. Tab Content */}
      {/* MODULES TAB */}
      {activeTab === 'courses' && (
        <div className="space-y-4">
          {safeCourses.length === 0 ? (
            <div className="bg-white dark:bg-slate-900 border border-dashed border-slate-200 dark:border-slate-800 rounded-3xl p-8 text-center text-xs text-slate-400 dark:text-slate-500 space-y-2">
              <GraduationCap className="w-8 h-8 mx-auto text-slate-400 mb-2" />
              <p className="font-bold text-slate-700 dark:text-slate-300">No course modules registered yet.</p>
              <p>Click "AI Syllabus" to research and generate complete academic tracks or "+ Add Module" manually.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {safeCourses.map((crs) => (
                <div
                  key={crs.id}
                  className="bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 rounded-3xl p-5 shadow-xs space-y-4 transition-colors"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="text-[10px] font-bold text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/60 px-2.5 py-0.5 rounded-md border border-blue-200/60 dark:border-blue-900/60">
                        {crs.code}
                      </span>
                      <h3 className="text-base font-bold text-slate-900 dark:text-slate-100 mt-1.5">{crs.name}</h3>
                    </div>
                    {crs.grade && (
                      <span className="text-xs font-extrabold text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 px-3 py-1 rounded-full border border-emerald-200 dark:border-emerald-800 font-mono">
                        Target: {crs.grade}
                      </span>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <div className="flex justify-between text-xs text-slate-500 dark:text-slate-400 font-medium">
                      <span className="truncate">Active: {crs.currentModule}</span>
                      <span className="font-bold text-slate-800 dark:text-slate-200">{crs.progress || 0}%</span>
                    </div>
                    <div className="w-full bg-slate-100 dark:bg-slate-800 rounded-full h-2 overflow-hidden">
                      <div
                        className="bg-blue-600 dark:bg-blue-500 h-2 rounded-full transition-all duration-500"
                        style={{ width: `${crs.progress || 0}%` }}
                      />
                    </div>
                  </div>

                  {/* Course Quick Action Tools */}
                  <div className="pt-2 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between flex-wrap gap-2 text-xs">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => {
                          setAiResearchCourseName(crs.name);
                          setShowAICourseModal(true);
                        }}
                        className="text-[11px] font-bold text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 flex items-center gap-1 transition-colors cursor-pointer"
                        title="AI Syllabus & Tutor"
                      >
                        <Sparkles className="w-3.5 h-3.5" />
                        <span>Syllabus</span>
                      </button>

                      <span className="text-slate-300 dark:text-slate-700">•</span>

                      <button
                        onClick={() => {
                          setFlashcardCourseTarget(crs.name);
                          setShowFlashcardsModal(true);
                        }}
                        className="text-[11px] font-bold text-purple-600 dark:text-purple-400 hover:text-purple-700 dark:hover:text-purple-300 flex items-center gap-1 transition-colors cursor-pointer"
                        title="Flashcards & Quiz"
                      >
                        <Brain className="w-3.5 h-3.5" />
                        <span>Flashcards</span>
                      </button>

                      <span className="text-slate-300 dark:text-slate-700">•</span>

                      <button
                        onClick={() => {
                          setNotesSummarizerCourseTarget(crs.name);
                          setShowNotesSummarizerModal(true);
                        }}
                        className="text-[11px] font-bold text-teal-600 dark:text-teal-400 hover:text-teal-700 dark:hover:text-teal-300 flex items-center gap-1 transition-colors cursor-pointer"
                        title="Notes Summarizer"
                      >
                        <FileText className="w-3.5 h-3.5" />
                        <span>Cheatsheet</span>
                      </button>
                    </div>

                    <span className="text-[10px] text-slate-400 dark:text-slate-500 font-medium">
                      Status: {crs.status || 'Active'}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* DEEP WORK & STUDY SESSIONS TAB */}
      {activeTab === 'study' && (
        <div className="space-y-5">
          {/* Integrated Pomodoro Focus Engine */}
          <PomodoroStudyTimer
            courses={safeCourses}
            onAddStudySession={onAddStudySession}
          />

          {/* Aggregate Study Metrics */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div className="bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 p-5 rounded-3xl shadow-xs space-y-1 transition-colors">
              <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                Total Deep Study Hours
              </span>
              <div className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-slate-100 font-mono">
                {studyHours} Hours
              </div>
            </div>
            <div className="bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 p-5 rounded-3xl shadow-xs space-y-1 transition-colors">
              <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                Completed Focus Sprints
              </span>
              <div className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-slate-100 font-mono">
                {safeStudySessions.length} Sprints
              </div>
            </div>
          </div>

          {/* Recent Study History */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 rounded-3xl p-5 shadow-xs space-y-3.5 transition-colors">
            <h4 className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
              Study Sprint History
            </h4>
            {safeStudySessions.length === 0 ? (
              <div className="py-8 text-center text-xs text-slate-400 dark:text-slate-500 border border-dashed border-slate-200 dark:border-slate-800 rounded-2xl">
                No study sessions logged yet. Use the Deep Work Pomodoro above or click "+ Log Session".
              </div>
            ) : (
              <div className="space-y-2">
                {safeStudySessions.map((s) => (
                  <div
                    key={s.id}
                    className="flex items-center justify-between p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-700/60 text-xs"
                  >
                    <div>
                      <span className="font-bold text-slate-900 dark:text-slate-100 block">{s.topic}</span>
                      <span className="text-[11px] text-slate-500 dark:text-slate-400">{s.courseName}</span>
                    </div>
                    <div className="text-right">
                      <span className="font-bold text-blue-600 dark:text-blue-400 font-mono">{s.durationMinutes} mins</span>
                      <span className="text-[10px] text-slate-400 dark:text-slate-500 block">{s.date}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* PROJECTS TAB */}
      {activeTab === 'projects' && (
        <div className="space-y-4">
          {safeProjects.length === 0 ? (
            <div className="bg-white dark:bg-slate-900 border border-dashed border-slate-200 dark:border-slate-800 rounded-3xl p-8 text-center text-xs text-slate-400 dark:text-slate-500">
              No academic projects added yet. Click "+ Add Project" to build your portfolio.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {safeProjects.map((p) => (
                <div
                  key={p.id}
                  className="bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 rounded-3xl p-5 shadow-xs space-y-3 transition-colors"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <FolderGit2 className="w-4 h-4 text-slate-400 dark:text-slate-500 shrink-0" />
                      <h3 className="font-bold text-slate-900 dark:text-slate-100 text-sm">{p.title}</h3>
                    </div>
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                        p.completed
                          ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400'
                          : 'bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-400'
                      }`}
                    >
                      {p.completed ? 'Completed' : 'In Progress'}
                    </span>
                  </div>

                  <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2">{p.description}</p>

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {p.technologies?.map((tech, idx) => (
                      <span
                        key={idx}
                        className="text-[10px] font-medium px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {p.githubUrl && (
                    <div className="pt-2 border-t border-slate-100 dark:border-slate-800/80">
                      <a
                        href={p.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="text-[11px] font-bold text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white flex items-center gap-1.5 transition-colors"
                      >
                        <Github className="w-3.5 h-3.5" />
                        <span>View Repository</span>
                      </a>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* ASSIGNMENTS TAB */}
      {activeTab === 'assignments' && (
        <div className="space-y-4">
          {safeAssignments.length === 0 ? (
            <div className="bg-white dark:bg-slate-900 border border-dashed border-slate-200 dark:border-slate-800 rounded-3xl p-8 text-center text-xs text-slate-400 dark:text-slate-500">
              No assignments recorded. Click "+ Add Assignment" or import from AI Syllabus.
            </div>
          ) : (
            <div className="space-y-2">
              {safeAssignments.map((asg) => (
                <div
                  key={asg.id}
                  onClick={() => onToggleAssignmentStatus && onToggleAssignmentStatus(asg.id)}
                  className="bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 rounded-2xl p-4 shadow-xs flex items-center justify-between gap-3 cursor-pointer hover:border-slate-300 dark:hover:border-slate-700 transition-colors text-xs"
                >
                  <div className="flex items-center gap-3">
                    <div className="text-slate-400 dark:text-slate-500">
                      {asg.status === 'completed' ? (
                        <CheckSquare className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                      ) : (
                        <Square className="w-4 h-4" />
                      )}
                    </div>
                    <div>
                      <span
                        className={`font-bold ${
                          asg.status === 'completed'
                            ? 'line-through text-slate-400 dark:text-slate-500'
                            : 'text-slate-900 dark:text-slate-100'
                        }`}
                      >
                        {asg.title}
                      </span>
                      <span className="text-[11px] text-slate-500 dark:text-slate-400 block">{asg.courseName}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                        asg.priority === 'high'
                          ? 'bg-rose-50 dark:bg-rose-950/60 text-rose-700 dark:text-rose-400'
                          : asg.priority === 'medium'
                          ? 'bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-400'
                          : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
                      }`}
                    >
                      {asg.priority}
                    </span>
                    <span className="text-[11px] text-slate-400 dark:text-slate-500 font-medium">Due: {asg.dueDate}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* ADD MODULE MODAL */}
      {showAddCourseModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 rounded-3xl max-w-md w-full p-5 sm:p-6 space-y-4 shadow-xl border border-slate-200 dark:border-slate-800 text-xs">
            <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">Add Academic Course Module</h3>
            <form onSubmit={handleCreateCourse} className="space-y-3">
              <div>
                <label className="font-semibold text-slate-700 dark:text-slate-300 block mb-1">Course Name</label>
                <input
                  type="text"
                  required
                  value={courseName}
                  onChange={(e) => setCourseName(e.target.value)}
                  placeholder="e.g. Distributed Systems"
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100"
                />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="font-semibold text-slate-700 dark:text-slate-300 block mb-1">Course Code</label>
                  <input
                    type="text"
                    value={courseCode}
                    onChange={(e) => setCourseCode(e.target.value)}
                    placeholder="SWE-401"
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100"
                  />
                </div>
                <div>
                  <label className="font-semibold text-slate-700 dark:text-slate-300 block mb-1">Expected Grade</label>
                  <select
                    value={courseGrade}
                    onChange={(e) => setCourseGrade(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100"
                  >
                    <option value="A">A</option>
                    <option value="A-">A-</option>
                    <option value="B+">B+</option>
                    <option value="B">B</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="font-semibold text-slate-700 dark:text-slate-300 block mb-1">Current Focus / Module</label>
                <input
                  type="text"
                  value={currentModule}
                  onChange={(e) => setCurrentModule(e.target.value)}
                  placeholder="e.g. Consensus Algorithms"
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100"
                />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddCourseModal(false)}
                  className="px-3.5 py-2 rounded-xl text-slate-600 dark:text-slate-400 font-semibold hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-slate-900 dark:bg-blue-600 text-white font-semibold hover:bg-slate-800 dark:hover:bg-blue-500"
                >
                  Save Module
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ADD ASSIGNMENT MODAL */}
      {showAddAssignmentModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 rounded-3xl max-w-md w-full p-5 sm:p-6 space-y-4 shadow-xl border border-slate-200 dark:border-slate-800 text-xs">
            <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">Add Academic Assignment</h3>
            <form onSubmit={handleCreateAssignment} className="space-y-3">
              <div>
                <label className="font-semibold text-slate-700 dark:text-slate-300 block mb-1">Title</label>
                <input
                  type="text"
                  required
                  value={asgTitle}
                  onChange={(e) => setAsgTitle(e.target.value)}
                  placeholder="e.g. Raft Consensus Implementation"
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100"
                />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="font-semibold text-slate-700 dark:text-slate-300 block mb-1">Course Name</label>
                  <input
                    type="text"
                    value={asgCourse}
                    onChange={(e) => setAsgCourse(e.target.value)}
                    placeholder="Distributed Systems"
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100"
                  />
                </div>
                <div>
                  <label className="font-semibold text-slate-700 dark:text-slate-300 block mb-1">Priority</label>
                  <select
                    value={asgPriority}
                    onChange={(e) => setAsgPriority(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100"
                  >
                    <option value="high">High</option>
                    <option value="medium">Medium</option>
                    <option value="low">Low</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="font-semibold text-slate-700 dark:text-slate-300 block mb-1">Due Date</label>
                <input
                  type="date"
                  value={asgDueDate}
                  onChange={(e) => setAsgDueDate(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100"
                />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddAssignmentModal(false)}
                  className="px-3.5 py-2 rounded-xl text-slate-600 dark:text-slate-400 font-semibold hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-500"
                >
                  Save Assignment
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ADD PROJECT MODAL */}
      {showAddProjectModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 rounded-3xl max-w-md w-full p-5 sm:p-6 space-y-4 shadow-xl border border-slate-200 dark:border-slate-800 text-xs">
            <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">Add Academic Project</h3>
            <form onSubmit={handleCreateProject} className="space-y-3">
              <div>
                <label className="font-semibold text-slate-700 dark:text-slate-300 block mb-1">Project Title</label>
                <input
                  type="text"
                  required
                  value={projTitle}
                  onChange={(e) => setProjTitle(e.target.value)}
                  placeholder="e.g. Distributed Key-Value Store"
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100"
                />
              </div>
              <div>
                <label className="font-semibold text-slate-700 dark:text-slate-300 block mb-1">Category / Domain</label>
                <input
                  type="text"
                  value={projCategory}
                  onChange={(e) => setProjCategory(e.target.value)}
                  placeholder="Systems Engineering"
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100"
                />
              </div>
              <div>
                <label className="font-semibold text-slate-700 dark:text-slate-300 block mb-1">Tech Stack (comma separated)</label>
                <input
                  type="text"
                  value={projTech}
                  onChange={(e) => setProjTech(e.target.value)}
                  placeholder="Go, Raft, gRPC, Docker"
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100"
                />
              </div>
              <div>
                <label className="font-semibold text-slate-700 dark:text-slate-300 block mb-1">GitHub URL (optional)</label>
                <input
                  type="url"
                  value={projGithub}
                  onChange={(e) => setProjGithub(e.target.value)}
                  placeholder="https://github.com/..."
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100"
                />
              </div>
              <div>
                <label className="font-semibold text-slate-700 dark:text-slate-300 block mb-1">Description</label>
                <textarea
                  value={projDesc}
                  onChange={(e) => setProjDesc(e.target.value)}
                  placeholder="Summary of requirements, algorithms used, and outcomes..."
                  rows={3}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100"
                />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddProjectModal(false)}
                  className="px-3.5 py-2 rounded-xl text-slate-600 dark:text-slate-400 font-semibold hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-500"
                >
                  Save Project
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ADD STUDY SESSION MODAL */}
      {showAddStudyModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 rounded-3xl max-w-md w-full p-5 sm:p-6 space-y-4 shadow-xl border border-slate-200 dark:border-slate-800 text-xs">
            <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">Log Academic Study Session</h3>
            <form onSubmit={handleCreateStudySession} className="space-y-3">
              <div>
                <label className="font-semibold text-slate-700 dark:text-slate-300 block mb-1">Topic Studied</label>
                <input
                  type="text"
                  required
                  value={studyTopic}
                  onChange={(e) => setStudyTopic(e.target.value)}
                  placeholder="e.g. Paxos vs Raft consensus walkthrough"
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100"
                />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="font-semibold text-slate-700 dark:text-slate-300 block mb-1">Subject / Course</label>
                  <input
                    type="text"
                    value={studyCourse}
                    onChange={(e) => setStudyCourse(e.target.value)}
                    placeholder="Distributed Systems"
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100"
                  />
                </div>
                <div>
                  <label className="font-semibold text-slate-700 dark:text-slate-300 block mb-1">Duration (Mins)</label>
                  <input
                    type="number"
                    min="5"
                    value={studyDuration}
                    onChange={(e) => setStudyDuration(e.target.value)}
                    placeholder="45"
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100"
                  />
                </div>
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddStudyModal(false)}
                  className="px-3.5 py-2 rounded-xl text-slate-600 dark:text-slate-400 font-semibold hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-slate-900 dark:bg-blue-600 text-white font-semibold hover:bg-slate-800 dark:hover:bg-blue-500"
                >
                  Save Session
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* AI Academic Course Researcher & Syllabus Architect Modal */}
      <AICourseResearcherModal
        isOpen={showAICourseModal}
        onClose={() => {
          setShowAICourseModal(false);
          setAiResearchCourseName('');
        }}
        initialCourseName={aiResearchCourseName}
        onAddCourse={onAddAcademicCourse}
        onAddAssignment={onAddAcademicAssignment}
        onAddStudySession={onAddStudySession}
      />

      {/* AI Active Recall & Flashcard Deck Modal */}
      <AIFlashcardsModal
        isOpen={showFlashcardsModal}
        onClose={() => setShowFlashcardsModal(false)}
        courses={safeCourses}
        initialCourse={flashcardCourseTarget}
      />

      {/* GPA & Final Exam Simulator Modal */}
      <GPACalculatorModal
        isOpen={showGPAModal}
        onClose={() => setShowGPAModal(false)}
        courses={safeCourses}
      />

      {/* AI Lecture Notes & Cheatsheet Summarizer Modal */}
      <AINotesSummarizerModal
        isOpen={showNotesSummarizerModal}
        onClose={() => setShowNotesSummarizerModal(false)}
        courses={safeCourses}
        initialCourse={notesSummarizerCourseTarget}
      />
    </div>
  );
};
