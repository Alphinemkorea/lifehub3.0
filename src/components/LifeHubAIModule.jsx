import React, { useState } from 'react';
import {
  Sparkles,
  Target,
  ArrowRight,
  CheckCircle2,
  Calendar,
  Wallet,
  GraduationCap,
  Activity,
  Briefcase,
  Layers,
  Clock,
  Send,
  Bot,
  User,
  Sliders,
  Check,
  AlertCircle,
  HelpCircle,
  TrendingUp,
  FileText,
  Copy,
  ChevronRight,
  Zap,
  Repeat,
  Plus
} from 'lucide-react';

export const LifeHubAIModule = ({
  data = {},
  onCommitAIPlan,
  onAcceptAISuggestion,
  onIgnoreAISuggestion,
  onNavigateTab,
  onUpdateUserProfile,
}) => {
  const [activeSubTab, setActiveSubTab] = useState('planner'); // 'planner' | 'import' | 'chat' | 'profile'
  
  // ----------------------------------------------------
  // GOAL PLANNER WIZARD STATE
  // ----------------------------------------------------
  const [goalStep, setGoalStep] = useState(1); // 1: prompt, 2: clarify, 3: plan preview, 4: accepted
  const [goalText, setGoalText] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('finance');
  const [isLoading, setIsLoading] = useState(false);
  
  // Clarification questions state
  const [clarificationData, setClarificationData] = useState(null);
  const [selectedClarifications, setSelectedClarifications] = useState({});
  
  // Generated Plan state
  const [generatedPlan, setGeneratedPlan] = useState(null);
  const [modifyInput, setModifyInput] = useState('');
  const [isModifying, setIsModifying] = useState(false);
  const [acceptedSummary, setAcceptedSummary] = useState(null);

  // ----------------------------------------------------
  // IMPORT FROM ANY AI STATE
  // ----------------------------------------------------
  const [importText, setImportText] = useState('');
  const [isImporting, setIsImporting] = useState(false);
  const [importedPlan, setImportedPlan] = useState(null);

  // ----------------------------------------------------
  // CONVERSATIONAL CHAT STATE
  // ----------------------------------------------------
  const [chatMessages, setChatMessages] = useState([
    {
      id: '1',
      sender: 'ai',
      text: `Hello ${data?.user?.name || 'there'}. I'm your LifeHub Intelligence Layer. Instead of just answering questions, I turn your goals and ideas into realistic, actionable LifeHub plans. What would you like to work on today?`,
      timestamp: 'Just now',
    },
  ]);
  const [chatInput, setChatInput] = useState('');
  const [isChatTyping, setIsChatTyping] = useState(false);

  // Quick Starters
  const starterCategories = [
    {
      id: 'finance',
      title: 'Money & Savings',
      prompt: 'I want to save KSh 80,000 for a laptop by December, but I also have school expenses.',
      icon: Wallet,
      color: 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800',
    },
    {
      id: 'health',
      title: 'Health & Muscle',
      prompt: 'I want to build lean muscle and reach 75kg with consistent 4-day workouts.',
      icon: Activity,
      color: 'bg-rose-50 dark:bg-rose-950/40 text-rose-700 dark:text-rose-300 border-rose-200 dark:border-rose-800',
    },
    {
      id: 'education',
      title: 'Education & Study',
      prompt: 'I want to master Python and backend systems with 6 hours of weekly deep work.',
      icon: GraduationCap,
      color: 'bg-blue-50 dark:bg-blue-950/40 text-blue-700 dark:text-blue-300 border-blue-200 dark:border-blue-800',
    },
  ];

  // ----------------------------------------------------
  // STEP 1 -> STEP 2: START PLANNING & ASK CLARIFICATIONS
  // ----------------------------------------------------
  const handleStartPlanning = async (textToUse, catToUse) => {
    const prompt = textToUse || goalText;
    const category = catToUse || selectedCategory;
    if (!prompt.trim()) return;

    if (textToUse) setGoalText(textToUse);
    if (catToUse) setSelectedCategory(catToUse);

    setIsLoading(true);
    try {
      const res = await fetch('/api/ai/clarify-goal', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          goalText: prompt,
          category,
          userContext: {
            user: data?.user,
            healthProfile: data?.healthProfile,
            accounts: data?.accounts,
            savingsGoals: data?.savingsGoals,
            academicCourses: data?.academicCourses,
          },
        }),
      });

      if (res.ok) {
        const json = await res.json();
        setClarificationData(json);
        // Pre-fill defaults
        const defaults = {};
        (json.questions || []).forEach((q) => {
          if (q.options && q.options.length > 0) {
            defaults[q.id] = q.options[0];
          }
        });
        setSelectedClarifications(defaults);
        setGoalStep(2);
      } else {
        // Fallback clarification
        setClarificationData({
          summary: 'Clarifying your plan targets and timeline',
          questions: [
            {
              id: 'q1',
              question: 'What is your primary weekly time commitment?',
              options: ['2-3 hours/week', '4-6 hours/week', '7+ hours/week'],
            },
            {
              id: 'q2',
              question: 'How aggressive do you want this plan to be?',
              options: ['Balanced (Sustainable pace)', 'Aggressive (Fast track)', 'Gentle (Low friction)'],
            },
          ],
        });
        setSelectedClarifications({
          q1: '4-6 hours/week',
          q2: 'Balanced (Sustainable pace)',
        });
        setGoalStep(2);
      }
    } catch (err) {
      console.error('Error fetching clarifications:', err);
      // Fallback
      setGoalStep(2);
    } finally {
      setIsLoading(false);
    }
  };

  // ----------------------------------------------------
  // STEP 2 -> STEP 3: GENERATE STRUCTURED PLAN
  // ----------------------------------------------------
  const handleGeneratePlan = async () => {
    setIsLoading(true);
    try {
      const res = await fetch('/api/ai/plan-goal', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          goalText,
          category: selectedCategory,
          clarifications: selectedClarifications,
          userContext: {
            user: data?.user,
            healthProfile: data?.healthProfile,
            accounts: data?.accounts,
            savingsGoals: data?.savingsGoals,
            academicCourses: data?.academicCourses,
          },
          constraints: {
            currency: data?.user?.currencySymbol || 'KSh',
            availableStudyDays: ['Wednesday', 'Thursday', 'Saturday'],
            preferredWorkoutTime: 'Evening',
          },
        }),
      });

      if (res.ok) {
        const json = await res.json();
        if (json.plan) {
          setGeneratedPlan(json.plan);
          setGoalStep(3);
        }
      }
    } catch (err) {
      console.error('Error generating structured plan:', err);
    } finally {
      setIsLoading(false);
    }
  };

  // ----------------------------------------------------
  // MODIFY PLAN WITH AI
  // ----------------------------------------------------
  const handleModifyPlan = async () => {
    if (!modifyInput.trim() || !generatedPlan) return;
    setIsModifying(true);
    try {
      const res = await fetch('/api/ai/modify-plan', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          currentPlan: generatedPlan,
          userFeedback: modifyInput.trim(),
          userContext: { user: data?.user },
        }),
      });

      if (res.ok) {
        const json = await res.json();
        if (json.plan) {
          setGeneratedPlan(json.plan);
          setModifyInput('');
        }
      }
    } catch (err) {
      console.error('Error modifying plan:', err);
    } finally {
      setIsModifying(false);
    }
  };

  // ----------------------------------------------------
  // ACCEPT PLAN & COMMIT TO LIFEHUB DATA
  // ----------------------------------------------------
  const handleAcceptAndCommit = (planToCommit) => {
    const plan = planToCommit || generatedPlan;
    if (!plan) return;

    if (onCommitAIPlan) {
      onCommitAIPlan(plan);
    }

    setAcceptedSummary({
      title: plan.planTitle || plan.goal?.title || 'Goal Plan',
      category: plan.category,
      goalTitle: plan.goal?.title,
      targetValue: plan.goal?.targetValue,
      tasksCount: (plan.tasksToCreate || []).length,
      habitsCount: (plan.habitsToCreate || []).length,
      eventsCount: (plan.calendarEventsToSchedule || []).length,
    });

    setGoalStep(4);
  };

  // ----------------------------------------------------
  // IMPORT FROM ANY AI (CHATGPT / CLAUDE / GEMINI)
  // ----------------------------------------------------
  const handleImportAIPlan = async () => {
    if (!importText.trim()) return;
    setIsImporting(true);
    try {
      const res = await fetch('/api/ai/import-plan', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          rawText: importText,
          userContext: {
            user: data?.user,
            healthProfile: data?.healthProfile,
            savingsGoals: data?.savingsGoals,
          },
        }),
      });

      if (res.ok) {
        const json = await res.json();
        if (json.plan) {
          setImportedPlan(json.plan);
        }
      }
    } catch (err) {
      console.error('Error importing external AI plan:', err);
    } finally {
      setIsImporting(false);
    }
  };

  // ----------------------------------------------------
  // CHAT INTERACTION
  // ----------------------------------------------------
  const handleSendChatMessage = async (e) => {
    e.preventDefault();
    if (!chatInput.trim()) return;

    const userMessage = {
      id: Date.now().toString(),
      sender: 'user',
      text: chatInput.trim(),
      timestamp: 'Just now',
    };

    setChatMessages((prev) => [...prev, userMessage]);
    setChatInput('');
    setIsChatTyping(true);

    try {
      const contextSummary = `User: ${data?.user?.name || 'Alex'}. Currency: ${data?.user?.currencySymbol || 'KSh'}. Weight: ${data?.healthProfile?.weightKg || 72}kg. Savings: ${data?.savingsGoals?.map(s => s.title + ' ' + s.currentAmount + '/' + s.targetAmount).join(', ')}.`;
      const res = await fetch('/api/ai/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: userMessage.text,
          contextSummary,
        }),
      });

      if (res.ok) {
        const json = await res.json();
        if (json.reply) {
          setChatMessages((prev) => [
            ...prev,
            {
              id: (Date.now() + 1).toString(),
              sender: 'ai',
              text: json.reply,
              timestamp: 'Just now',
            },
          ]);
          setIsChatTyping(false);
          return;
        }
      }
    } catch (err) {
      console.warn('AI chat error fallback:', err);
    }

    setChatMessages((prev) => [
      ...prev,
      {
        id: (Date.now() + 1).toString(),
        sender: 'ai',
        text: `I've analyzed your question. As your LifeHub Assistant, I recommend turning this into a structured plan in the Goal Architect tab so we can automatically schedule and track your milestones!`,
        timestamp: 'Just now',
      },
    ]);
    setIsChatTyping(false);
  };

  return (
    <div className="space-y-6 pb-16 max-w-5xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-200 dark:border-slate-800">
        <div>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-purple-600 text-white flex items-center justify-center shadow-xs">
              <Sparkles className="w-4 h-4" />
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-slate-100 tracking-tight">
              LifeHub Intelligence
            </h2>
          </div>
          <p className="text-slate-500 dark:text-slate-400 text-xs sm:text-sm mt-1">
            The intelligence layer that understands your life data and turns goals into realistic, scheduled plans.
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="flex items-center gap-1 bg-slate-100 dark:bg-slate-800 p-1 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold self-start sm:self-auto overflow-x-auto">
          <button
            onClick={() => setActiveSubTab('planner')}
            className={`px-3 py-1.5 rounded-lg transition-all ${
              activeSubTab === 'planner'
                ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-2xs'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
            }`}
          >
            🎯 Goal Architect
          </button>
          <button
            onClick={() => setActiveSubTab('import')}
            className={`px-3 py-1.5 rounded-lg transition-all ${
              activeSubTab === 'import'
                ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-2xs'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
            }`}
          >
            📥 Import Any AI
          </button>
          <button
            onClick={() => setActiveSubTab('chat')}
            className={`px-3 py-1.5 rounded-lg transition-all ${
              activeSubTab === 'chat'
                ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-2xs'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
            }`}
          >
            💬 Life Advisor Chat
          </button>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* TAB 1: GOAL ARCHITECT (THE FLAGSHIP CONVERSATIONAL PLAN BUILDER) */}
      {/* ========================================================================= */}
      {activeSubTab === 'planner' && (
        <div className="space-y-6">
          {/* Step Progress Indicator */}
          <div className="flex items-center justify-between max-w-xl mx-auto px-4">
            <div className="flex items-center gap-2">
              <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                goalStep >= 1 ? 'bg-purple-600 text-white' : 'bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
              }`}>
                1
              </div>
              <span className={`text-xs font-semibold ${goalStep >= 1 ? 'text-purple-900 dark:text-purple-300' : 'text-slate-400 dark:text-slate-500'}`}>
                What you want
              </span>
            </div>
            <div className={`h-0.5 w-12 ${goalStep >= 2 ? 'bg-purple-600' : 'bg-slate-200 dark:bg-slate-800'}`} />
            <div className="flex items-center gap-2">
              <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                goalStep >= 2 ? 'bg-purple-600 text-white' : 'bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
              }`}>
                2
              </div>
              <span className={`text-xs font-semibold ${goalStep >= 2 ? 'text-purple-900 dark:text-purple-300' : 'text-slate-400 dark:text-slate-500'}`}>
                Clarify
              </span>
            </div>
            <div className={`h-0.5 w-12 ${goalStep >= 3 ? 'bg-purple-600' : 'bg-slate-200 dark:bg-slate-800'}`} />
            <div className="flex items-center gap-2">
              <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                goalStep >= 3 ? 'bg-purple-600 text-white' : 'bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
              }`}>
                3
              </div>
              <span className={`text-xs font-semibold ${goalStep >= 3 ? 'text-purple-900 dark:text-purple-300' : 'text-slate-400 dark:text-slate-500'}`}>
                Review Plan
              </span>
            </div>
          </div>

          {/* ---------------------------------------------------- */}
          {/* STEP 1: GOAL INTAKE & STARTER PILLARS */}
          {/* ---------------------------------------------------- */}
          {goalStep === 1 && (
            <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-2xs space-y-6 transition-colors">
              <div className="text-center max-w-xl mx-auto space-y-2">
                <span className="text-xs font-bold uppercase tracking-wider text-purple-600 dark:text-purple-300 bg-purple-50 dark:bg-purple-950/50 px-3 py-1 rounded-full border border-purple-200 dark:border-purple-800">
                  Step 1: Goal Definition
                </span>
                <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-slate-100">
                  What are you trying to achieve?
                </h3>
                <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                  Tell LifeHub your goal in your own words. We'll ask a few clarifying questions and architect a realistic plan.
                </p>
              </div>

              {/* Main Goal Input */}
              <div className="max-w-2xl mx-auto space-y-3">
                <div className="relative">
                  <textarea
                    rows={3}
                    value={goalText}
                    onChange={(e) => setGoalText(e.target.value)}
                    placeholder="e.g., I want to save KSh 80,000 for a laptop by December, but I also have school expenses..."
                    className="w-full p-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 focus:bg-white dark:focus:bg-slate-800 focus:outline-hidden focus:ring-2 focus:ring-purple-500/20 focus:border-purple-600 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 resize-none shadow-2xs"
                  />
                  <button
                    onClick={() => handleStartPlanning()}
                    disabled={!goalText.trim() || isLoading}
                    className="absolute bottom-3 right-3 px-4 py-2 bg-purple-600 hover:bg-purple-700 disabled:opacity-50 text-white rounded-lg font-bold text-xs flex items-center gap-1.5 shadow-xs transition-all active:scale-95"
                  >
                    {isLoading ? 'Thinking...' : 'Continue'}
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                <p className="text-[11px] text-slate-400 dark:text-slate-500 text-center">
                  💡 Or choose a quick-start template below:
                </p>
              </div>

              {/* Quick Starters Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 pt-2">
                {starterCategories.map((starter) => {
                  const Icon = starter.icon;
                  return (
                    <button
                      key={starter.id}
                      onClick={() => handleStartPlanning(starter.prompt, starter.id)}
                      className="p-4 rounded-xl border border-slate-200/80 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40 hover:bg-white dark:hover:bg-slate-800 hover:border-purple-300 dark:hover:border-purple-600/60 hover:shadow-2xs text-left transition-all duration-150 flex flex-col justify-between group"
                    >
                      <div className="flex items-center gap-2 mb-2">
                        <div className={`p-1.5 rounded-lg border ${starter.color}`}>
                          <Icon className="w-4 h-4" />
                        </div>
                        <span className="font-bold text-xs text-slate-900 dark:text-slate-100 group-hover:text-purple-700 dark:group-hover:text-purple-400">
                          {starter.title}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
                        "{starter.prompt}"
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* ---------------------------------------------------- */}
          {/* STEP 2: CLARIFICATION (NO BLIND ASSUMPTIONS) */}
          {/* ---------------------------------------------------- */}
          {goalStep === 2 && clarificationData && (
            <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-2xs space-y-6 max-w-2xl mx-auto transition-colors">
              <div className="space-y-1.5 border-b border-slate-100 dark:border-slate-800 pb-4">
                <span className="text-xs font-bold uppercase tracking-wider text-purple-600 dark:text-purple-300 bg-purple-50 dark:bg-purple-950/50 px-3 py-1 rounded-full border border-purple-200 dark:border-purple-800">
                  Step 2: Clarifying Your Intent
                </span>
                <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 pt-2">
                  {clarificationData.summary || "Let's calibrate this for your lifestyle"}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Goal: <span className="font-semibold text-slate-800 dark:text-slate-200">"{goalText}"</span>
                </p>
              </div>

              {/* Questions List */}
              <div className="space-y-5">
                {(clarificationData.questions || []).map((q, idx) => (
                  <div key={q.id || idx} className="space-y-2.5">
                    <label className="text-xs font-bold text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
                      <span className="w-4 h-4 rounded-full bg-purple-100 dark:bg-purple-900/60 text-purple-700 dark:text-purple-300 text-[10px] flex items-center justify-center font-bold">
                        {idx + 1}
                      </span>
                      {q.question}
                    </label>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {(q.options || []).map((opt) => {
                        const isSelected = selectedClarifications[q.id] === opt;
                        return (
                          <button
                            key={opt}
                            onClick={() =>
                              setSelectedClarifications((prev) => ({
                                ...prev,
                                [q.id]: opt,
                              }))
                            }
                            className={`p-2.5 rounded-xl text-xs text-left font-medium border transition-all flex items-center justify-between ${
                              isSelected
                                ? 'bg-purple-50 dark:bg-purple-950/60 border-purple-500 text-purple-900 dark:text-purple-200 ring-1 ring-purple-500'
                                : 'bg-slate-50/50 dark:bg-slate-800/40 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                            }`}
                          >
                            <span>{opt}</span>
                            {isSelected && <Check className="w-3.5 h-3.5 text-purple-600 dark:text-purple-400" />}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="flex items-center justify-between pt-4 border-t border-slate-100 dark:border-slate-800">
                <button
                  onClick={() => setGoalStep(1)}
                  className="text-xs font-semibold text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200"
                >
                  ← Back to Goal
                </button>
                <button
                  onClick={handleGeneratePlan}
                  disabled={isLoading}
                  className="px-5 py-2.5 bg-purple-600 hover:bg-purple-700 disabled:opacity-50 text-white rounded-xl font-bold text-xs flex items-center gap-2 shadow-xs transition-all active:scale-95"
                >
                  {isLoading ? 'Building Your Plan...' : 'Generate Realistic Plan'}
                  <Sparkles className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* ---------------------------------------------------- */}
          {/* STEP 3: STRUCTURED PLAN REVIEW & MODIFICATION */}
          {/* ---------------------------------------------------- */}
          {goalStep === 3 && generatedPlan && (
            <div className="space-y-6">
              {/* The Signature LifeHub Plan Card */}
              <div className="bg-white dark:bg-slate-900 rounded-2xl border-2 border-purple-200 dark:border-purple-900/60 shadow-sm overflow-hidden transition-colors">
                {/* Plan Header */}
                <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-purple-950 text-white p-6">
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-2">
                    <span className="text-[10px] font-bold uppercase tracking-wider bg-purple-500/30 text-purple-200 px-3 py-1 rounded-full border border-purple-400/30">
                      {generatedPlan.category} blueprint
                    </span>
                    <span className="text-xs text-slate-300 font-medium">
                      Tailored to your LifeHub Schedule
                    </span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                    {generatedPlan.planTitle || generatedPlan.goal?.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-purple-200 mt-1">
                    {generatedPlan.weeklySummary}
                  </p>

                  {/* Goal Metric Badges */}
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mt-4 pt-4 border-t border-white/10 text-xs">
                    {generatedPlan.goal?.targetValue && (
                      <div className="bg-white/10 rounded-xl p-2.5 backdrop-blur-xs">
                        <span className="text-[10px] text-slate-300 block uppercase font-bold">Target Metric</span>
                        <span className="font-bold text-white text-sm">{generatedPlan.goal.targetValue}</span>
                      </div>
                    )}
                    {generatedPlan.goal?.deadline && (
                      <div className="bg-white/10 rounded-xl p-2.5 backdrop-blur-xs">
                        <span className="text-[10px] text-slate-300 block uppercase font-bold">Target Deadline</span>
                        <span className="font-bold text-white text-sm">{generatedPlan.goal.deadline}</span>
                      </div>
                    )}
                    {generatedPlan.budgetAdjustment?.recommendedWeeklySaving && (
                      <div className="bg-white/10 rounded-xl p-2.5 backdrop-blur-xs col-span-2 sm:col-span-1">
                        <span className="text-[10px] text-slate-300 block uppercase font-bold">Weekly Saving</span>
                        <span className="font-bold text-emerald-300 text-sm">
                          {data?.user?.currencySymbol || 'KSh'} {generatedPlan.budgetAdjustment.recommendedWeeklySaving.toLocaleString()}
                        </span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Plan Body Sections */}
                <div className="p-6 space-y-6">
                  {/* 1. Weekly Rhythm / Schedule */}
                  {generatedPlan.schedulePlan && generatedPlan.schedulePlan.length > 0 && (
                    <div className="space-y-3">
                      <h4 className="text-xs font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wider flex items-center gap-1.5">
                        <Calendar className="w-4 h-4 text-purple-600 dark:text-purple-400" />
                        Weekly Execution Rhythm
                      </h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {generatedPlan.schedulePlan.map((slot, idx) => (
                          <div
                            key={idx}
                            className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/80 flex items-start gap-2.5"
                          >
                            <span className="w-7 h-7 rounded-lg bg-purple-100 dark:bg-purple-900/60 text-purple-700 dark:text-purple-300 text-xs font-bold flex items-center justify-center shrink-0">
                              {slot.day?.substring(0, 3)}
                            </span>
                            <div className="text-xs">
                              <span className="font-bold text-slate-900 dark:text-slate-100 block">{slot.day} {slot.time ? `• ${slot.time}` : ''}</span>
                              <span className="text-slate-600 dark:text-slate-400 mt-0.5 block">{slot.action || slot.focus || slot.exercises?.join(', ')}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* 2. Milestones */}
                  {generatedPlan.milestones && generatedPlan.milestones.length > 0 && (
                    <div className="space-y-3">
                      <h4 className="text-xs font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wider flex items-center gap-1.5">
                        <Target className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                        Key Milestones
                      </h4>
                      <div className="space-y-2">
                        {generatedPlan.milestones.map((ms, idx) => (
                          <div key={idx} className="flex items-center justify-between p-2.5 rounded-xl bg-indigo-50/50 dark:bg-indigo-950/30 border border-indigo-100 dark:border-indigo-900/50 text-xs">
                            <span className="font-semibold text-slate-800 dark:text-slate-200 flex items-center gap-2">
                              <CheckCircle2 className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
                              {ms.title}
                            </span>
                            {ms.targetDate && (
                              <span className="text-indigo-700 dark:text-indigo-300 font-bold bg-indigo-100/60 dark:bg-indigo-900/60 px-2 py-0.5 rounded-md text-[11px]">
                                {ms.targetDate}
                              </span>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* 3. Action Tasks & Habits That Will Be Provisioned */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Tasks */}
                    <div className="space-y-2">
                      <h4 className="text-xs font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wider flex items-center gap-1.5">
                        <Zap className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
                        Action Tasks to Create
                      </h4>
                      <div className="space-y-1.5">
                        {(generatedPlan.tasksToCreate || []).map((t, idx) => (
                          <div key={idx} className="p-2 rounded-lg bg-amber-50/40 dark:bg-amber-950/20 border border-amber-200/60 dark:border-amber-900/40 text-xs flex items-center justify-between">
                            <span className="font-medium text-slate-800 dark:text-slate-200">{t.title}</span>
                            <span className="text-[10px] font-bold uppercase text-amber-700 dark:text-amber-300 bg-amber-100 dark:bg-amber-900/50 px-1.5 py-0.5 rounded">
                              {t.priority || 'high'}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Habits */}
                    <div className="space-y-2">
                      <h4 className="text-xs font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wider flex items-center gap-1.5">
                        <Repeat className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                        Habits to Track
                      </h4>
                      <div className="space-y-1.5">
                        {(generatedPlan.habitsToCreate || []).map((h, idx) => (
                          <div key={idx} className="p-2 rounded-lg bg-emerald-50/40 dark:bg-emerald-950/20 border border-emerald-200/60 dark:border-emerald-900/40 text-xs flex items-center justify-between">
                            <span className="font-medium text-slate-800 dark:text-slate-200">{h.title}</span>
                            <span className="text-[10px] font-bold uppercase text-emerald-700 dark:text-emerald-300 bg-emerald-100 dark:bg-emerald-900/50 px-1.5 py-0.5 rounded">
                              {h.frequency || 'daily'}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* 4. Why This Works */}
                  {generatedPlan.whyThisWorks && (
                    <div className="p-4 rounded-xl bg-purple-50 dark:bg-purple-950/40 border border-purple-200/70 dark:border-purple-900/50 text-xs text-purple-900 dark:text-purple-200 leading-relaxed">
                      <span className="font-bold block mb-1">🧠 Why this works for you:</span>
                      {generatedPlan.whyThisWorks}
                    </div>
                  )}
                </div>

                {/* Interactive Modification Bar */}
                <div className="bg-slate-50 dark:bg-slate-800/80 p-4 border-t border-slate-200 dark:border-slate-700 space-y-3">
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      value={modifyInput}
                      onChange={(e) => setModifyInput(e.target.value)}
                      placeholder='Tweak this plan (e.g., "I don&#39;t have time on Wednesdays — move to Saturday" or "Reduce weekly savings")'
                      className="flex-1 px-3.5 py-2 text-xs rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:outline-hidden focus:ring-2 focus:ring-purple-400"
                    />
                    <button
                      onClick={handleModifyPlan}
                      disabled={!modifyInput.trim() || isModifying}
                      className="px-4 py-2 bg-slate-800 dark:bg-slate-700 hover:bg-slate-900 dark:hover:bg-slate-600 disabled:opacity-50 text-white rounded-xl text-xs font-semibold transition-colors shrink-0"
                    >
                      {isModifying ? 'Adjusting...' : 'Modify Plan'}
                    </button>
                  </div>

                  {/* Big Primary Action Buttons */}
                  <div className="flex flex-wrap items-center justify-between gap-2 pt-2">
                    <button
                      onClick={() => setGoalStep(1)}
                      className="text-xs font-semibold text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200"
                    >
                      ← Start Over
                    </button>
                    
                    <button
                      onClick={() => handleAcceptAndCommit(generatedPlan)}
                      className="px-6 py-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-bold text-xs sm:text-sm flex items-center gap-2 shadow-md hover:shadow-lg transition-all duration-150 active:scale-95"
                    >
                      <Check className="w-4 h-4 stroke-[3]" />
                      Accept Plan & Commit to LifeHub
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ---------------------------------------------------- */}
          {/* STEP 4: CELEBRATION & REAL PROVISIONING CONFIRMATION */}
          {/* ---------------------------------------------------- */}
          {goalStep === 4 && acceptedSummary && (
            <div className="bg-white dark:bg-slate-900 rounded-2xl p-8 border-2 border-emerald-300 dark:border-emerald-600 shadow-sm text-center max-w-xl mx-auto space-y-5 transition-colors">
              <div className="w-16 h-16 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 flex items-center justify-center mx-auto shadow-xs">
                <CheckCircle2 className="w-8 h-8" />
              </div>

              <div className="space-y-1.5">
                <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/60 px-3 py-1 rounded-full border border-emerald-200 dark:border-emerald-800">
                  Plan Activated in LifeHub
                </span>
                <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100">
                  {acceptedSummary.title} is now Live!
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 max-w-md mx-auto">
                  LifeHub has created your goal, action tasks, habits, and schedule items.
                </p>
              </div>

              <div className="grid grid-cols-3 gap-2 py-2 text-center text-xs">
                <div className="p-3 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
                  <span className="text-lg font-bold text-purple-700 dark:text-purple-400 block">1</span>
                  <span className="text-[10px] text-slate-500 dark:text-slate-400 uppercase font-semibold">Goal Created</span>
                </div>
                <div className="p-3 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
                  <span className="text-lg font-bold text-emerald-700 dark:text-emerald-400 block">{acceptedSummary.habitsCount}</span>
                  <span className="text-[10px] text-slate-500 dark:text-slate-400 uppercase font-semibold">Habits Added</span>
                </div>
                <div className="p-3 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
                  <span className="text-lg font-bold text-amber-700 dark:text-amber-400 block">{acceptedSummary.tasksCount}</span>
                  <span className="text-[10px] text-slate-500 dark:text-slate-400 uppercase font-semibold">Tasks Ready</span>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
                {onNavigateTab && (
                  <button
                    onClick={() => onNavigateTab('goals')}
                    className="px-4 py-2 bg-slate-900 dark:bg-purple-600 hover:bg-slate-800 dark:hover:bg-purple-700 text-white rounded-xl text-xs font-bold"
                  >
                    View in Goals & Habits →
                  </button>
                )}
                <button
                  onClick={() => {
                    setGoalStep(1);
                    setGoalText('');
                    setGeneratedPlan(null);
                  }}
                  className="px-4 py-2 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-xl text-xs font-bold"
                >
                  Architect Another Goal
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* ========================================================================= */}
      {/* TAB 2: IMPORT FROM ANY AI (CHATGPT / CLAUDE / GEMINI / PERPLEXITY) */}
      {/* ========================================================================= */}
      {activeSubTab === 'import' && (
        <div className="space-y-6 max-w-3xl mx-auto">
          <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-2xs space-y-4 transition-colors">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/40 px-3 py-1 rounded-full border border-blue-200 dark:border-blue-800">
                Universal AI Converter
              </span>
              <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 mt-2">
                Import Recommendation from Any AI
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                Paste a workout split, study roadmap, or budget plan generated by ChatGPT, Claude, Gemini, or written yourself. LifeHub converts it into structured, executable data.
              </p>
            </div>

            <textarea
              rows={6}
              value={importText}
              onChange={(e) => setImportText(e.target.value)}
              placeholder="Paste AI response here (e.g. '12-Week Workout Plan: Monday - Chest & Triceps, Tuesday - Back & Biceps...')"
              className="w-full p-4 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-mono bg-slate-50 dark:bg-slate-800 focus:bg-white dark:focus:bg-slate-800 focus:outline-hidden focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-slate-800 dark:text-slate-200 resize-none"
            />

            <div className="flex items-center justify-between pt-1">
              <span className="text-[11px] text-slate-400 dark:text-slate-500">
                Supports ChatGPT, Gemini, Claude, Perplexity & Markdown
              </span>
              <button
                onClick={handleImportAIPlan}
                disabled={!importText.trim() || isImporting}
                className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white rounded-xl font-bold text-xs flex items-center gap-2 shadow-xs transition-all active:scale-95"
              >
                {isImporting ? 'Converting Plan...' : 'Analyze & Convert to LifeHub'}
                <Sparkles className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Imported Plan Preview */}
          {importedPlan && (
            <div className="bg-white dark:bg-slate-900 rounded-2xl border-2 border-blue-200 dark:border-blue-800 p-6 shadow-sm space-y-5 transition-colors">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider bg-blue-100 dark:bg-blue-900/60 text-blue-800 dark:text-blue-300 px-2.5 py-0.5 rounded-full">
                    Converted Plan
                  </span>
                  <h4 className="font-bold text-slate-900 dark:text-slate-100 text-base mt-1">{importedPlan.planTitle}</h4>
                </div>
                <span className="text-xs text-emerald-600 dark:text-emerald-400 font-bold bg-emerald-50 dark:bg-emerald-950/60 px-2.5 py-1 rounded-lg border border-emerald-200 dark:border-emerald-800">
                  ✓ Validated
                </span>
              </div>

              {importedPlan.conflictsDetected && importedPlan.conflictsDetected.length > 0 && (
                <div className="p-3 bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 rounded-xl text-xs text-amber-800 dark:text-amber-300 flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold">Schedule Alignment Notice:</span>
                    <ul className="list-disc list-inside mt-0.5 text-[11px]">
                      {importedPlan.conflictsDetected.map((c, i) => <li key={i}>{c}</li>)}
                    </ul>
                  </div>
                </div>
              )}

              <div className="p-3 bg-slate-50 dark:bg-slate-800 rounded-xl text-xs text-slate-700 dark:text-slate-300 space-y-1">
                <span className="font-bold block text-slate-900 dark:text-slate-100">Weekly Rhythm:</span>
                <p>{importedPlan.weeklySummary}</p>
              </div>

              <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-100 dark:border-slate-800">
                <button
                  onClick={() => setImportedPlan(null)}
                  className="px-4 py-2 text-xs font-semibold text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200"
                >
                  Cancel
                </button>
                <button
                  onClick={() => handleAcceptAndCommit(importedPlan)}
                  className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-bold text-xs flex items-center gap-2 shadow-xs transition-all active:scale-95"
                >
                  <Check className="w-4 h-4 stroke-[3]" />
                  Accept Plan & Add to LifeHub
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* ========================================================================= */}
      {/* TAB 3: LIFE ADVISOR CHAT (CONVERSATIONAL INTELLIGENCE) */}
      {/* ========================================================================= */}
      {activeSubTab === 'chat' && (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xs flex flex-col h-[520px] overflow-hidden max-w-3xl mx-auto transition-colors">
          <div className="p-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-slate-50/50 dark:bg-slate-800/40">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-purple-100 dark:bg-purple-900/60 text-purple-700 dark:text-purple-300 flex items-center justify-center font-bold">
                <Bot className="w-4 h-4" />
              </div>
              <div>
                <span className="font-bold text-slate-900 dark:text-slate-100 text-xs block">LifeHub AI Life Advisor</span>
                <span className="text-[10px] text-emerald-600 dark:text-emerald-400 block">Connected to Live LifeHub OS Context</span>
              </div>
            </div>

            <button
              onClick={() => setActiveSubTab('planner')}
              className="text-[11px] text-purple-700 dark:text-purple-300 bg-purple-50 dark:bg-purple-950/60 px-2.5 py-1 rounded-lg font-bold hover:bg-purple-100 dark:hover:bg-purple-900/80 border border-purple-200 dark:border-purple-800"
            >
              Open Goal Architect →
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 p-4 overflow-y-auto space-y-3 text-xs">
            {chatMessages.map((m) => (
              <div
                key={m.id}
                className={`flex ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl p-3.5 leading-relaxed ${
                    m.sender === 'user'
                      ? 'bg-slate-900 dark:bg-purple-600 text-white'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 border border-slate-200/60 dark:border-slate-700/60'
                  }`}
                >
                  {m.text}
                </div>
              </div>
            ))}
            {isChatTyping && (
              <div className="flex justify-start">
                <div className="bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 rounded-2xl px-4 py-2 text-xs italic">
                  LifeHub AI is analyzing...
                </div>
              </div>
            )}
          </div>

          {/* Quick Prompt Chips */}
          <div className="px-3 py-1.5 bg-slate-50 dark:bg-slate-800/80 border-t border-slate-100 dark:border-slate-800 flex items-center gap-1.5 overflow-x-auto text-[11px]">
            <span className="text-slate-400 dark:text-slate-500 font-bold shrink-0">Try:</span>
            <button
              onClick={() => setChatInput("What should I focus on today?")}
              className="px-2.5 py-1 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 hover:border-purple-300 dark:hover:border-purple-500 text-slate-700 dark:text-slate-300 shrink-0"
            >
              "What should I focus on today?"
            </button>
            <button
              onClick={() => setChatInput("How are my laptop savings tracking?")}
              className="px-2.5 py-1 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 hover:border-purple-300 dark:hover:border-purple-500 text-slate-700 dark:text-slate-300 shrink-0"
            >
              "How are my laptop savings tracking?"
            </button>
            <button
              onClick={() => setChatInput("Help me balance study and workout consistency")}
              className="px-2.5 py-1 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 hover:border-purple-300 dark:hover:border-purple-500 text-slate-700 dark:text-slate-300 shrink-0"
            >
              "Balance study & workouts"
            </button>
          </div>

          {/* Input Form */}
          <form onSubmit={handleSendChatMessage} className="p-3 border-t border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 flex gap-2">
            <input
              type="text"
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              placeholder="Ask anything about your finances, courses, health, or schedule..."
              className="flex-1 px-3.5 py-2.5 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:bg-white dark:focus:bg-slate-800 focus:outline-hidden focus:ring-2 focus:ring-purple-400"
            />
            <button
              type="submit"
              disabled={!chatInput.trim()}
              className="px-4 py-2.5 rounded-xl bg-purple-700 hover:bg-purple-800 disabled:opacity-50 text-white font-semibold text-xs flex items-center gap-1 transition-colors"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>
      )}
    </div>
  );
};
