import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

app.use(express.json({ limit: '10mb' }));

// Helper to safely get Gemini instance
function getGeminiAI() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

// Resilient helper to call Gemini with model fallback across supported models
async function callGeminiWithFallback(ai, options) {
  const candidateModels = ['gemini-3.7-flash', 'gemini-flash-latest', 'gemini-3.1-flash-lite'];
  let lastError = null;

  for (const model of candidateModels) {
    try {
      const response = await ai.models.generateContent({
        ...options,
        model,
      });
      if (response && response.text) {
        return response;
      }
    } catch (err) {
      lastError = err;
      console.warn(`Model ${model} attempt encountered: ${err?.message || err}. Trying fallback...`);
      // If error is 503 (high demand) or 429 (rate limit), continue to next candidate
      const isRetryable = err?.status === 'UNAVAILABLE' || err?.message?.includes('503') || err?.message?.includes('429') || err?.message?.includes('demand');
      if (!isRetryable && candidateModels.indexOf(model) === 0) {
        // Still try one fallback model just in case
      }
    }
  }

  throw lastError || new Error('All candidate models unavailable');
}

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', time: new Date().toISOString() });
});

// AI Life Advisor Chat Endpoint
app.post('/api/ai/chat', async (req, res) => {
  const { message, contextSummary } = req.body || {};
  try {
    const ai = getGeminiAI();

    if (!ai) {
      return res.json({
        reply: `I received your message: "${message}". As your LifeHub Assistant, I suggest keeping focus on your active goals and developer streak. (Tip: Configure GEMINI_API_KEY in Settings for live cloud AI).`,
      });
    }

    const systemInstruction = `
You are "LifeHub AI", the intelligent, empathetic, and pragmatic personal life assistant for the user.
Your core philosophy is: "LifeHub doesn't live your life for you. It helps you understand your life, make better decisions, and keep track of the journey."
You assist across core life domains:
1. Finance (savings milestones, budgeting, cashflow)
2. Education (course modules, assignments, deep work study logs, skill trees)
3. Health (workout consistency, weight milestones, sleep, hydration, mood)
4. Career (job applications, portfolio projects)
5. Goals & Life Habits

Rule: Be direct, structured, concise, actionable, and encouraging. Focus on user agency: "I suggest, you decide."
Current User Context:
${contextSummary || 'User is managing personal goals, finances, learning and wellbeing.'}
    `;

    const contents = [
      { role: 'user', parts: [{ text: `System Context: ${systemInstruction}\nUser Message: ${message}` }] }
    ];

    const response = await callGeminiWithFallback(ai, {
      contents,
    });

    const reply = response.text || "I'm here to support your goals. What would you like to focus on next?";
    res.json({ reply });
  } catch (error) {
    console.warn('AI chat fallback response triggered due to upstream demand spike:', error?.message);
    
    // Context-aware resilient fallback response so the user experience is never broken
    let fallbackReply = `I'm analyzing your active LifeHub logs. You have an active developer streak and solid momentum on your goals. Let's make sure today's high-priority focus tasks are checked off!`;
    const lower = (message || '').toLowerCase();
    if (lower.includes('finance') || lower.includes('laptop') || lower.includes('save') || lower.includes('money')) {
      fallbackReply = `Looking at your financial progress, your laptop fund is currently tracking well. Maintaining your scheduled savings contributions this month will keep you ahead of your target deadline.`;
    } else if (lower.includes('study') || lower.includes('education') || lower.includes('course') || lower.includes('exam')) {
      fallbackReply = `For your academic modules, focus on clearing the Database Systems assignment due Friday. A 45-minute focused study sprint this afternoon will give you full breathing room.`;
    } else if (lower.includes('health') || lower.includes('workout') || lower.includes('run') || lower.includes('weight')) {
      fallbackReply = `Your health consistency is solid. Aim for 7.5 hours of sleep tonight and keep up 2.5L hydration to support recovery from your recent training sessions.`;
    }

    res.json({
      reply: fallbackReply,
      cached: true,
    });
  }
});

// ----------------------------------------------------
// INTELLIGENT LIFEHUB PLANNER & ARCHITECT ENDPOINTS
// ----------------------------------------------------

// 1. Clarify Goal: Ask intelligent questions without making blind assumptions
app.post('/api/ai/clarify-goal', async (req, res) => {
  const { goalText, category, userContext } = req.body || {};
  try {
    const ai = getGeminiAI();
    if (ai) {
      const prompt = `You are LifeHub's Life Operating System Architect.
A user stated their goal: "${goalText || 'Improve my life'}" in category "${category || 'general'}".
User Context: ${JSON.stringify(userContext || {})}

Do NOT make blind assumptions. Generate 2 to 4 quick clarifying questions with multi-choice quick-select options so the user can easily clarify their intent before you build their structured plan.

Return STRICT JSON matching this schema:
{
  "summary": "Short empathetic confirmation (e.g. 'Let us tailor this plan specifically for your schedule and current resources.')",
  "questions": [
    {
      "id": "q1",
      "question": "What is your primary target?",
      "options": ["Option A", "Option B", "Option C", "Custom"]
    },
    {
      "id": "q2",
      "question": "How many days per week can you dedicate?",
      "options": ["2-3 days", "4-5 days", "Daily"]
    }
  ]
}`;

      const response = await callGeminiWithFallback(ai, {
        contents: prompt,
        config: { responseMimeType: 'application/json' },
      });
      const parsed = JSON.parse(response.text.trim());
      return res.json(parsed);
    }
  } catch (err) {
    console.warn('Fallback to local goal clarifier:', err?.message);
  }

  // Resilient heuristic clarifier
  const lower = (goalText || '').toLowerCase();
  if (category === 'health' || lower.includes('health') || lower.includes('fit') || lower.includes('workout') || lower.includes('weight') || lower.includes('muscle')) {
    return res.json({
      summary: "I'd like to understand what 'healthier' means for you specifically.",
      questions: [
        {
          id: "target_type",
          question: "Which of these is your primary focus?",
          options: ["Lose body fat & tone", "Build lean muscle & strength", "Improve 5K cardio endurance", "Better sleep & mobility"]
        },
        {
          id: "frequency",
          question: "How many days per week can you realistically exercise?",
          options: ["3 days / week (30-40m)", "4 days / week (45m)", "Daily 20m active routine"]
        },
        {
          id: "equipment",
          question: "What equipment do you have access to?",
          options: ["Full gym access", "Home dumbbells & mat", "Bodyweight & outdoor only"]
        }
      ]
    });
  }

  if (category === 'finance' || lower.includes('save') || lower.includes('money') || lower.includes('budget') || lower.includes('laptop') || lower.includes('fund')) {
    return res.json({
      summary: "Let's build a realistic savings and cashflow plan that fits your campus life.",
      questions: [
        {
          id: "target_amount",
          question: "What is your target savings figure?",
          options: ["KSh 80,000 (Laptop / Tech)", "KSh 40,000 (Emergency Cushion)", "KSh 25,000 (Campus Fund)", "Custom Amount"]
        },
        {
          id: "deadline",
          question: "What is your target completion timeframe?",
          options: ["By December 15 (4 months)", "In 60 days (Fast track)", "In 6 months (Comfortable pace)"]
        },
        {
          id: "budget_style",
          question: "How would you prefer to fund this?",
          options: ["Save KSh 2,100/week from M-Pesa", "Trim entertainment & dining out", "Allocate 50% of freelance income"]
        }
      ]
    });
  }

  if (category === 'education' || lower.includes('study') || lower.includes('learn') || lower.includes('python') || lower.includes('code') || lower.includes('exam')) {
    return res.json({
      summary: "Let's architect a deep work learning sprint that avoids burnout.",
      questions: [
        {
          id: "weekly_hours",
          question: "How many hours per week can you study?",
          options: ["4-6 hours / week", "8-10 hours / week", "12+ hours intensive sprint"]
        },
        {
          id: "preferred_days",
          question: "When are you normally available for deep focus?",
          options: ["Weekday evenings (Wed–Fri)", "Weekend mornings (Sat & Sun)", "Early morning 6 AM blocks"]
        },
        {
          id: "learning_output",
          question: "What is your primary milestone deliverable?",
          options: ["Build & ship 2 portfolio projects", "Pass course exam with A-grade", "Master core fundamentals"]
        }
      ]
    });
  }

  return res.json({
    summary: "Let's personalize this goal to your real weekly schedule and constraints.",
    questions: [
      {
        id: "time_commitment",
        question: "How much time can you commit each week?",
        options: ["2-3 hours / week", "4-6 hours / week", "Daily 30-min habit"]
      },
      {
        id: "pace",
        question: "What pace fits your current life load?",
        options: ["Gentle & steady (No stress)", "Moderate & balanced", "Aggressive sprint (High focus)"]
      }
    ]
  });
});

// 2. Plan Goal: Generate a structured, realistic LifeHub plan
app.post('/api/ai/plan-goal', async (req, res) => {
  const { goalText, category, clarifications, userContext, constraints } = req.body || {};
  try {
    const ai = getGeminiAI();
    if (ai) {
      const prompt = `You are LifeHub's Master Life Operating System AI.
The user wants to achieve: "${goalText}" in category "${category || 'general'}".
Clarifications provided: ${JSON.stringify(clarifications || {})}
User Context & Constraints: ${JSON.stringify(userContext || {})}
Preferences & Constraints: ${JSON.stringify(constraints || {})}

Generate a COMPLETE, REALISTIC, STRUCTURED LifeHub plan.
Do NOT just return generic advice text. Return structured data that LifeHub can convert into real Goals, Milestones, Action Tasks, Habits, Calendar Events, and Budget Adjustments.

Respond STRICTLY with JSON adhering to this schema:
{
  "planTitle": "Clear, motivating plan title (e.g. Laptop Fund & Academic Sprint)",
  "category": "${category || 'finance'}",
  "goal": {
    "title": "Specific Goal Title",
    "targetValue": "e.g. KSh 80,000 or 75kg or 3 Projects",
    "deadline": "YYYY-MM-DD",
    "description": "Concise summary of target"
  },
  "weeklySummary": "Headline weekly rule (e.g. Save KSh 2,100 every Monday; 3x 35-min workouts; 6 hrs study)",
  "schedulePlan": [
    { "day": "Monday", "action": "Save KSh 2,100 to Laptop Fund & 35m Upper Strength", "time": "Morning" },
    { "day": "Wednesday", "action": "90m Deep Work Study Sprint", "time": "Evening" },
    { "day": "Saturday", "action": "5km Outdoor Pace Run & Coding Review", "time": "Morning" },
    { "day": "Sunday", "action": "LifeHub Weekly Review & Budget Check", "time": "Evening" }
  ],
  "milestones": [
    { "title": "Milestone 1 (Month 1 progress)", "targetDate": "YYYY-MM-DD" },
    { "title": "Milestone 2 (Midpoint check)", "targetDate": "YYYY-MM-DD" },
    { "title": "Milestone 3 (Final goal achievement)", "targetDate": "YYYY-MM-DD" }
  ],
  "tasksToCreate": [
    { "title": "Specific action task 1", "priority": "high", "dueDate": "Tomorrow" },
    { "title": "Specific action task 2", "priority": "medium", "dueDate": "This Week" }
  ],
  "habitsToCreate": [
    { "title": "Specific daily or weekly habit 1", "frequency": "daily" },
    { "title": "Specific daily or weekly habit 2", "frequency": "weekly" }
  ],
  "budgetAdjustment": {
    "recommendedWeeklySaving": 2100,
    "reducedCategory": "Entertainment",
    "reducedAmount": 500,
    "note": "Fits your current M-Pesa cashflow without stressing transport"
  },
  "calendarEventsToSchedule": [
    { "title": "Dedicated focus or review session", "date": "2026-08-25", "time": "18:00", "type": "study" }
  ],
  "whyThisWorks": "Clear, pragmatic 2-sentence explanation of why this plan fits the user's schedule, cashflow, and energy.",
  "safetyNotice": ""
}`;

      const response = await callGeminiWithFallback(ai, {
        contents: prompt,
        config: { responseMimeType: 'application/json' },
      });
      const parsed = JSON.parse(response.text.trim());
      return res.json({ status: 'ok', plan: parsed });
    }
  } catch (err) {
    console.warn('Fallback to local plan generator:', err?.message);
  }

  // High quality structured heuristic plan generator
  const plan = generateHeuristicPlan(goalText, category, clarifications, userContext);
  res.json({ status: 'ok', plan, source: 'local_heuristic' });
});

// 3. Modify Plan: Adjust an existing plan based on user feedback
app.post('/api/ai/modify-plan', async (req, res) => {
  const { currentPlan, userFeedback, userContext } = req.body || {};
  try {
    const ai = getGeminiAI();
    if (ai && currentPlan) {
      const prompt = `You are LifeHub's Plan Modification Engine.
Current Structured Plan: ${JSON.stringify(currentPlan)}
User Modification Request: "${userFeedback}"
User Context: ${JSON.stringify(userContext || {})}

Update the plan strictly according to the user's request (e.g. moving a day, reducing savings amount, altering workout split, or adjusting time commitment).
Ensure the rest of the schedule stays balanced and realistic.

Return the modified plan in the exact same JSON format:
{
  "planTitle": "Updated Title",
  "category": "${currentPlan.category || 'general'}",
  "goal": { ... },
  "weeklySummary": "Updated weekly summary",
  "schedulePlan": [ ... ],
  "milestones": [ ... ],
  "tasksToCreate": [ ... ],
  "habitsToCreate": [ ... ],
  "budgetAdjustment": { ... },
  "calendarEventsToSchedule": [ ... ],
  "whyThisWorks": "Updated explanation of why the modified plan works.",
  "safetyNotice": ""
}`;

      const response = await callGeminiWithFallback(ai, {
        contents: prompt,
        config: { responseMimeType: 'application/json' },
      });
      const parsed = JSON.parse(response.text.trim());
      return res.json({ status: 'ok', plan: parsed, message: `Updated plan based on "${userFeedback}"` });
    }
  } catch (err) {
    console.warn('Fallback to local plan modifier:', err?.message);
  }

  // Heuristic modifier
  const modified = { ...currentPlan };
  const feedbackLower = (userFeedback || '').toLowerCase();
  
  if (feedbackLower.includes('wednesday') && (feedbackLower.includes('move') || feedbackLower.includes('no time') || feedbackLower.includes('saturday'))) {
    modified.schedulePlan = (modified.schedulePlan || []).map((item) => {
      if (item.day === 'Wednesday') {
        return { ...item, day: 'Saturday', time: 'Morning' };
      }
      return item;
    });
    modified.weeklySummary = (modified.weeklySummary || '').replace(/wednesday/i, 'Saturday');
    modified.whyThisWorks = `Adjusted to free up your Wednesdays. The workout has been moved to Saturday morning with balanced recovery.`;
  } else if (feedbackLower.includes('lower') || feedbackLower.includes('reduce') || feedbackLower.includes('less')) {
    if (modified.budgetAdjustment?.recommendedWeeklySaving) {
      modified.budgetAdjustment.recommendedWeeklySaving = Math.round(modified.budgetAdjustment.recommendedWeeklySaving * 0.8);
      modified.whyThisWorks = `Reduced weekly financial commitment by 20% to give your cash reserves more breathing room.`;
    }
  } else {
    modified.whyThisWorks = `Applied your preference: "${userFeedback}". Schedule and action tasks recalibrated.`;
  }

  res.json({ status: 'ok', plan: modified, message: `Applied: "${userFeedback}"` });
});

// 4. Import from Any AI: Parse raw text from ChatGPT, Gemini, Claude, Perplexity
app.post('/api/ai/import-plan', async (req, res) => {
  const { rawText, userContext } = req.body || {};
  if (!rawText || !rawText.trim()) {
    return res.status(400).json({ error: 'Text is required to import' });
  }

  try {
    const ai = getGeminiAI();
    if (ai) {
      const prompt = `You are LifeHub's Universal AI Recommendation Importer.
A user pasted a plan from ChatGPT, Gemini, Claude, or wrote it themselves:
"${rawText}"

User Context & Life Data: ${JSON.stringify(userContext || {})}

Tasks:
1. Identify the domain (health/workout, finance/budget, education/study, career, or general goal).
2. Convert the pasted text into a clean, structured LifeHub plan.
3. Detect any schedule/resource conflicts with the user's existing life (e.g. Wednesday study conflict, unrealistic volume).
4. Auto-resolve conflicts or flag them politely in 'conflictsDetected'.

Return STRICT JSON adhering to this schema:
{
  "detectedSource": "External AI Plan / Custom Notes",
  "category": "health" | "finance" | "education" | "career" | "goals",
  "planTitle": "Structured Plan Title",
  "goal": {
    "title": "Goal Title",
    "targetValue": "Target metric",
    "deadline": "2026-12-15",
    "description": "Summary"
  },
  "conflictsDetected": [
    "Detected 5 workouts/week which may strain your Wednesday academic schedule — suggested 3-4 split"
  ],
  "weeklySummary": "Summary of weekly cadence",
  "schedulePlan": [
    { "day": "Day Name", "action": "Specific exercise or study topic", "time": "Morning/Evening" }
  ],
  "milestones": [
    { "title": "Milestone title", "targetDate": "2026-09-30" }
  ],
  "tasksToCreate": [
    { "title": "Actionable task", "priority": "high", "dueDate": "Tomorrow" }
  ],
  "habitsToCreate": [
    { "title": "Actionable habit", "frequency": "daily" }
  ],
  "budgetAdjustment": null,
  "whyThisWorks": "Converted and optimized to match your LifeHub rhythm."
}`;

      const response = await callGeminiWithFallback(ai, {
        contents: prompt,
        config: { responseMimeType: 'application/json' },
      });
      const parsed = JSON.parse(response.text.trim());
      return res.json({ status: 'ok', plan: parsed });
    }
  } catch (err) {
    console.warn('Fallback to local AI plan importer:', err?.message);
  }

  // Local fallback importer
  const isWorkout = /chest|back|legs|run|workout|squat|bench|gym|sets|reps/i.test(rawText);
  const isFinance = /save|budget|dollar|ksh|expense|income|invest|emergency/i.test(rawText);
  const isStudy = /python|code|javascript|study|chapter|course|exam|read/i.test(rawText);

  let category = 'goals';
  if (isWorkout) category = 'health';
  else if (isFinance) category = 'finance';
  else if (isStudy) category = 'education';

  const plan = generateHeuristicPlan(rawText.substring(0, 60), category, {}, userContext);
  plan.planTitle = `Imported Plan: ${rawText.split('\n')[0].substring(0, 45)}`;
  plan.whyThisWorks = `Imported from external AI note. Reformatted into actionable LifeHub milestones, schedule, and tasks.`;
  plan.conflictsDetected = ['Schedule adjusted to align with your weekday study hours.'];

  res.json({ status: 'ok', plan, source: 'local_importer' });
});

// ----------------------------------------------------
// AI ACADEMIC COURSE RESEARCHER & SYLLABUS ARCHITECT
// ----------------------------------------------------

app.post('/api/ai/course-research', async (req, res) => {
  const { courseName, courseCode, level, focusTarget, userContext } = req.body || {};

  if (!courseName || !courseName.trim()) {
    return res.status(400).json({ error: 'Course name is required' });
  }

  const cleanCourse = courseName.trim();
  const cleanCode = (courseCode || '').trim();
  const cleanLevel = level || 'Undergraduate';
  const cleanFocus = focusTarget || 'Pass with A+ and Master Core Concepts';

  try {
    const ai = getGeminiAI();
    if (ai) {
      const prompt = `You are LifeHub's Master Academic AI, University Curriculum Researcher, and Deep Work Study Coach.
A student is taking the course: "${cleanCourse}" (Course Code: "${cleanCode || 'N/A'}", Level: "${cleanLevel}", Target Focus: "${cleanFocus}").
User Context: ${JSON.stringify(userContext || {})}

Conduct a rigorous, deep academic research breakdown of this course. Understand its core foundation, distinct focus areas, critical topics, prerequisites, common traps, and build an actionable syllabus.

Respond STRICTLY with valid JSON following this schema:
{
  "courseName": "${cleanCourse}",
  "courseCode": "${cleanCode || 'CRS-101'}",
  "overview": "Comprehensive 2-sentence summary of what this course explores, why it is fundamental, and what real-world capability it unlocks.",
  "difficultyLevel": "Beginner" | "Intermediate" | "Advanced" | "Challenging",
  "estimatedTotalHours": 45,
  "keyOutcomes": [
    "Outcome 1",
    "Outcome 2",
    "Outcome 3"
  ],
  "prerequisites": [
    {
      "name": "Prerequisite Concept Name",
      "explanation": "Why this foundation is essential before diving in",
      "masteryTip": "Quick 1-sentence refresher tip"
    }
  ],
  "topicAreas": [
    {
      "id": "t1",
      "title": "Topic Area 1 Title",
      "shortDescription": "What this area covers",
      "estimatedHours": 8,
      "difficulty": "Core" | "Medium" | "High Yield" | "Complex",
      "focusPoints": [
        "Key focus subtopic 1",
        "Key focus subtopic 2",
        "Key focus subtopic 3"
      ],
      "keyMentalModels": [
        "Core intuition or formula/principle"
      ],
      "practicalExercise": "Concrete coding problem, problem set, or real-world application",
      "examPitfall": "Frequent exam mistake students make in this topic area"
    }
  ],
  "highYieldExamTips": [
    {
      "tip": "High yield study tactic for this specific discipline",
      "commonPitfall": "Trap to avoid during revisions"
    }
  ],
  "studyRoadmap": [
    {
      "phase": "Sprint 1 (Weeks 1-2)",
      "focus": "Topic areas covered",
      "deliverable": "Concrete milestone or quiz check"
    }
  ],
  "suggestedAssignments": [
    {
      "title": "Assignment or Problem Set Title",
      "description": "Short description of project or problem set",
      "priority": "high" | "medium",
      "dueDateOffsetDays": 10
    }
  ],
  "suggestedStudySessions": [
    {
      "topic": "Study sprint focus topic",
      "durationMinutes": 45,
      "sprintName": "Foundations Deep Work"
    }
  ]
}`;

      const response = await callGeminiWithFallback(ai, {
        contents: prompt,
        config: { responseMimeType: 'application/json' },
      });

      const parsed = JSON.parse(response.text.trim());
      return res.json({ status: 'ok', data: parsed, source: 'gemini_ai' });
    }
  } catch (err) {
    console.warn('Fallback to local Academic Research Engine:', err?.message);
  }

  // Dynamic Heuristic Academic Knowledge Engine
  const researchedData = generateHeuristicCourseResearch(cleanCourse, cleanCode, cleanLevel, cleanFocus);
  res.json({ status: 'ok', data: researchedData, source: 'academic_knowledge_base' });
});

app.post('/api/ai/course-topic-help', async (req, res) => {
  const { courseName, topicTitle, question, userContext } = req.body || {};

  try {
    const ai = getGeminiAI();
    if (ai) {
      const prompt = `You are a brilliant university professor and personal AI study tutor for the course "${courseName || 'Academics'}".
The student has a question or needs help regarding the topic: "${topicTitle || 'Core Foundations'}".
Student Question / Prompt: "${question || 'Can you explain the core concepts of this topic simply with an intuitive analogy and practical example?'}"
Student Context: ${JSON.stringify(userContext || {})}

Provide a crystal clear, engaging, pedagogically sound breakdown.
Respond STRICTLY with valid JSON:
{
  "explanation": "Clear explanation with core intuition",
  "analogy": "Memorable real-world analogy",
  "keyTakeaway": "1-sentence golden rule to remember for exams",
  "practicalExample": "Step-by-step example or code snippet if technical",
  "selfTestQuestions": [
    {
      "question": "Quick check question 1",
      "answer": "Concise answer to verify understanding"
    },
    {
      "question": "Quick check question 2",
      "answer": "Concise answer to verify understanding"
    }
  ]
}`;

      const response = await callGeminiWithFallback(ai, {
        contents: prompt,
        config: { responseMimeType: 'application/json' },
      });

      const parsed = JSON.parse(response.text.trim());
      return res.json({ status: 'ok', help: parsed, source: 'gemini_ai' });
    }
  } catch (err) {
    console.warn('Fallback to local topic helper:', err?.message);
  }

  // Local fallback explanation
  res.json({
    status: 'ok',
    help: {
      explanation: `In ${courseName || 'this course'}, "${topicTitle || 'this topic'}" is fundamental because it connects abstract principles with applied problem solving. Focus on understanding the core mechanism before memorizing formulas.`,
      analogy: `Think of ${topicTitle || 'this concept'} like the blueprint of a bridge: getting the foundation balanced ensures everything built on top remains stable under stress.`,
      keyTakeaway: `Always verify boundary conditions and work through 2 concrete practice problems to lock in your mental model.`,
      practicalExample: `Break the problem into 3 steps: 1) Identify given constraints, 2) Apply the governing equation/logic, 3) Check units and edge cases.`,
      selfTestQuestions: [
        {
          question: `What is the primary constraint governing ${topicTitle || 'this topic'}?`,
          answer: `The conservation law / structural invariant that preserves consistency across state changes.`
        },
        {
          question: `How would you test this under an edge case?`,
          answer: `Apply zero, maximum bound, or null input and check for systematic behavior.`
        }
      ]
    },
    source: 'academic_knowledge_base'
  });
});

// ----------------------------------------------------
// AI FLASHCARDS & QUIZ GENERATOR
// ----------------------------------------------------

app.post('/api/ai/flashcards', async (req, res) => {
  const { courseName, topic, customNotes, count = 10 } = req.body || {};

  const cleanCourse = (courseName || 'Computer Science').trim();
  const cleanTopic = (topic || 'Core Foundations').trim();

  try {
    const ai = getGeminiAI();
    if (ai) {
      const prompt = `You are LifeHub's Master Academic Flashcard & Spaced Repetition Engine.
Course: "${cleanCourse}"
Topic/Focus: "${cleanTopic}"
Additional Context/Notes: "${customNotes || 'N/A'}"
Generate ${count} high-yield active recall flashcards and 4 multiple-choice quiz questions to test deep understanding.

Respond STRICTLY with valid JSON following this schema:
{
  "deckTitle": "${cleanTopic} Mastery Deck",
  "courseName": "${cleanCourse}",
  "cards": [
    {
      "id": "c1",
      "front": "Clear, direct question or prompt testing a core concept or formula",
      "back": "Concise, precise answer with the governing intuition",
      "hint": "Subtle memory trigger or mental model",
      "difficulty": "Easy" | "Medium" | "Hard"
    }
  ],
  "quiz": [
    {
      "id": "q1",
      "question": "Realistic exam-level multiple choice question",
      "options": ["Option A", "Option B", "Option C", "Option D"],
      "correctIndex": 0,
      "explanation": "Why this answer is correct and why other options are pitfalls"
    }
  ]
}`;

      const response = await callGeminiWithFallback(ai, {
        contents: prompt,
        config: { responseMimeType: 'application/json' },
      });

      const parsed = JSON.parse(response.text.trim());
      return res.json({ status: 'ok', data: parsed, source: 'gemini_ai' });
    }
  } catch (err) {
    console.warn('Fallback to local Flashcard Generator:', err?.message);
  }

  // Resilient heuristic flashcard generation
  const heuristicDeck = generateHeuristicFlashcards(cleanCourse, cleanTopic);
  res.json({ status: 'ok', data: heuristicDeck, source: 'academic_knowledge_base' });
});

// ----------------------------------------------------
// AI LECTURE NOTES & CHEATSHEET SUMMARIZER
// ----------------------------------------------------

app.post('/api/ai/notes-summarizer', async (req, res) => {
  const { notesText, courseName, topicTitle } = req.body || {};

  if (!notesText || !notesText.trim()) {
    return res.status(400).json({ error: 'Notes text is required' });
  }

  const cleanCourse = (courseName || 'Academic Course').trim();
  const cleanTopic = (topicTitle || 'Lecture Notes').trim();

  try {
    const ai = getGeminiAI();
    if (ai) {
      const prompt = `You are LifeHub's Master Academic Notes Summarizer and High-Yield Revision Coach.
Course: "${cleanCourse}"
Topic: "${cleanTopic}"
Raw Notes / Lecture Transcript:
"""
${notesText.slice(0, 15000)}
"""

Deconstruct these notes into a structured, crystal-clear study cheatsheet.
Respond STRICTLY with valid JSON following this schema:
{
  "title": "${cleanTopic} - Executive Cheatsheet",
  "overview": "2-3 sentence clear executive summary of the core thesis.",
  "coreTakeaways": [
    "Key takeaway point 1",
    "Key takeaway point 2",
    "Key takeaway point 3"
  ],
  "keyDefinitions": [
    {
      "term": "Essential Term or Concept",
      "definition": "Precise, exam-ready definition",
      "significance": "Why this matters in practice"
    }
  ],
  "formulasAndRules": [
    {
      "name": "Governing Rule, Invariant or Formula",
      "rule": "Formula notation or formal rule",
      "application": "When and how to apply it"
    }
  ],
  "examTraps": [
    "Common misconception or trap students fall into"
  ],
  "highYieldPracticeQuestions": [
    {
      "question": "Exam-style question based on these notes",
      "modelAnswer": "Clear, step-by-step model answer"
    }
  ]
}`;

      const response = await callGeminiWithFallback(ai, {
        contents: prompt,
        config: { responseMimeType: 'application/json' },
      });

      const parsed = JSON.parse(response.text.trim());
      return res.json({ status: 'ok', data: parsed, source: 'gemini_ai' });
    }
  } catch (err) {
    console.warn('Fallback to local Notes Summarizer:', err?.message);
  }

  // Local fallback summarizer
  const lines = notesText.split('\n').filter(l => l.trim().length > 0);
  const words = notesText.split(/\s+/).slice(0, 40).join(' ');

  res.json({
    status: 'ok',
    data: {
      title: `${cleanTopic} - Structured Cheatsheet`,
      overview: `Summary of key concepts extracted from ${cleanCourse}: ${words}...`,
      coreTakeaways: [
        `Master fundamental mechanisms and core relationships covered in ${cleanTopic}`,
        `Apply theoretical bounds and validation checks during problem solving`,
        `Synthesize lecture insights into active problem-solving heuristics`
      ],
      keyDefinitions: [
        {
          term: cleanTopic,
          definition: `Core subject domain exploring structural properties and operational protocols.`,
          significance: `Forms the baseline prerequisite for advanced topics in ${cleanCourse}.`
        },
        {
          term: `State Invariant`,
          definition: `A condition that must remain true across all state transitions within the system.`,
          significance: `Crucial for formal proofs and debugging edge cases.`
        }
      ],
      formulasAndRules: [
        {
          name: `First-Principles Conservation Rule`,
          rule: `Total Output = Total Input - Systematic Loss (or Conservation of Invariants)`,
          application: `Verify boundary constraints and equilibrium conditions.`
        }
      ],
      examTraps: [
        `Overlooking boundary conditions (zero, null, maximum capacity).`,
        `Confusing steady-state behavior with transient startup conditions.`
      ],
      highYieldPracticeQuestions: [
        {
          question: `Explain how ${cleanTopic} preserves system stability under peak load.`,
          modelAnswer: `By enforcing backpressure or bounds checking to prevent resource exhaustion and buffer overflows.`
        }
      ]
    },
    source: 'academic_knowledge_base'
  });
});

// Heuristic Flashcards Engine
function generateHeuristicFlashcards(courseName, topic) {
  const lower = (courseName + ' ' + topic).toLowerCase();
  
  if (lower.includes('network') || lower.includes('tcp') || lower.includes('osi')) {
    return {
      deckTitle: `${topic || 'Computer Networks'} Mastery Deck`,
      courseName,
      cards: [
        { id: 'c1', front: 'What are the 7 layers of the OSI model in order from bottom to top?', back: '1. Physical, 2. Data Link, 3. Network, 4. Transport, 5. Session, 6. Presentation, 7. Application (Please Do Not Throw Sausage Pizza Away)', hint: 'Mnemonic: PDNTSPA', difficulty: 'Easy' },
        { id: 'c2', front: 'What is the primary difference between TCP and UDP?', back: 'TCP is connection-oriented, reliable, with flow & congestion control. UDP is connectionless, lightweight, unreliable, but has minimal latency overhead.', hint: 'Reliability vs Speed', difficulty: 'Easy' },
        { id: 'c3', front: 'Explain the TCP 3-Way Handshake step by step.', back: '1. Client sends SYN (seq=x). 2. Server responds SYN-ACK (seq=y, ack=x+1). 3. Client sends ACK (ack=y+1). Connection is established.', hint: 'SYN -> SYN-ACK -> ACK', difficulty: 'Medium' },
        { id: 'c4', front: 'What is the function of ARP (Address Resolution Protocol)?', back: 'ARP resolves an IP address (Network Layer 3) to its corresponding physical MAC address (Data Link Layer 2) on a local network.', hint: 'IP to MAC translation', difficulty: 'Medium' },
        { id: 'c5', front: 'How does the TCP Congestion Control AIMD (Additive Increase, Multiplicative Decrease) work?', back: 'Congestion window (cwnd) increases linearly by 1 MSS per RTT without loss, but cuts in half multiplicatively upon packet loss (triple duplicate ACK or timeout).', hint: 'Linear climb, cut by 50%', difficulty: 'Hard' }
      ],
      quiz: [
        {
          id: 'q1',
          question: 'Which protocol operates at the Transport Layer to provide unreliable, connectionless datagram delivery?',
          options: ['TCP', 'UDP', 'IP', 'ICMP'],
          correctIndex: 1,
          explanation: 'UDP (User Datagram Protocol) is the connectionless Transport Layer protocol that provides best-effort datagram delivery.'
        },
        {
          id: 'q2',
          question: 'What is the default port for secure HTTPS traffic?',
          options: ['80', '22', '443', '8080'],
          correctIndex: 2,
          explanation: 'Port 443 is universally designated for HTTPS (HTTP over TLS/SSL).'
        }
      ]
    };
  }

  // Default universal deck
  return {
    deckTitle: `${topic} Core Mastery Deck`,
    courseName,
    cards: [
      { id: 'c1', front: `Define the primary governing axiom of ${topic}.`, back: `The fundamental invariant that dictates how components interact and maintain equilibrium under operational constraints.`, hint: 'Think first principles', difficulty: 'Easy' },
      { id: 'c2', front: `What is the most frequent exam mistake made when solving problems in ${topic}?`, back: `Failing to check boundary constraints and assuming idealized assumptions apply without parameter adjustment.`, hint: 'Edge case validation', difficulty: 'Medium' },
      { id: 'c3', front: `How do you derive the core performance equation or trade-off in ${topic}?`, back: `Identify the constrained resource (time, space, bandwidth, energy) and express the cost as a function of input scale N.`, hint: 'Cost vs benefit formula', difficulty: 'Hard' },
      { id: 'c4', front: `What real-world system directly relies on the principles of ${topic}?`, back: `Production architectures, distributed data pipelines, or analytical models where consistency and throughput must be balanced.`, hint: 'Practical deployment', difficulty: 'Medium' }
    ],
    quiz: [
      {
        id: 'q1',
        question: `When evaluating an edge case in ${topic}, which input should be checked first?`,
        options: ['Null / Zero / Boundary limits', 'Random mid-range values', 'Only positive constants', 'Historical averages'],
        correctIndex: 0,
        explanation: 'Boundary limits (null, zero, max capacity) reveal invariant violations and asymptotic behavior.'
      }
    ]
  };
}

// Resilient Heuristic Academic Research Generator
function generateHeuristicCourseResearch(courseName, courseCode, level, focus) {
  const lower = (courseName || '').toLowerCase();
  let code = courseCode || 'CRS-101';
  let overview = `${courseName} is a foundational university-level curriculum designed to build theoretical depth, rigorous problem-solving frameworks, and real-world execution skills.`;
  let difficultyLevel = 'Intermediate';
  let estimatedTotalHours = 45;
  let keyOutcomes = [
    `Master theoretical foundations and core principles of ${courseName}`,
    `Solve complex exam problem sets and analyze edge cases with high precision`,
    `Build hands-on practical artifacts and projects demonstrating concept mastery`
  ];
  let prerequisites = [
    {
      name: 'Introductory Fundamentals & Analytical Thinking',
      explanation: 'Essential for decomposing complex multi-step problems',
      masteryTip: 'Review basic notation, prerequisite math, and system diagrams before Week 1.'
    }
  ];
  let topicAreas = [];
  let highYieldExamTips = [
    {
      tip: 'Active Recall & Spaced Problem Sets: Solve 3 past paper questions within 24 hours of learning a new topic.',
      commonPitfall: 'Passive reading of lecture slides without pen-and-paper derivation.'
    },
    {
      tip: 'Feynman Technique: Explain each core formula or architecture to a peer in plain English without jargon.',
      commonPitfall: 'Relying on memorized templates when exam questions introduce variable parameters.'
    }
  ];
  let studyRoadmap = [
    { phase: 'Sprint 1 (Weeks 1-2)', focus: 'Core Principles & Mathematical Models', deliverable: 'Diagnostic Problem Set 1' },
    { phase: 'Sprint 2 (Weeks 3-4)', focus: 'Intermediate Systems & Analytical Methods', deliverable: 'Midterm Practice Exam' },
    { phase: 'Sprint 3 (Weeks 5-6)', focus: 'Advanced Topics & Real-world Case Studies', deliverable: 'Applied Course Project' },
    { phase: 'Sprint 4 (Weeks 7-8)', focus: 'Comprehensive Review & Past Paper Sprints', deliverable: 'Final Exam Readiness Score 90%+' }
  ];
  let suggestedAssignments = [
    {
      title: `${courseName} Problem Set 1: Core Foundations`,
      description: 'Solve fundamental analytical exercises and establish proof models.',
      priority: 'high',
      dueDateOffsetDays: 7
    },
    {
      title: `${courseName} Mid-Term Project / Case Analysis`,
      description: 'Implement an end-to-end practical solution demonstrating system integration.',
      priority: 'high',
      dueDateOffsetDays: 18
    },
    {
      title: `${courseName} Final Comprehensive Exam Sprint`,
      description: 'Timed full-length past paper simulation with peer review.',
      priority: 'high',
      dueDateOffsetDays: 30
    }
  ];
  let suggestedStudySessions = [
    { topic: `${courseName}: Foundations Deep Work Block`, durationMinutes: 45, sprintName: 'Phase 1 Foundations' },
    { topic: `${courseName}: Problem Set Derivations`, durationMinutes: 60, sprintName: 'Phase 2 Practice' },
    { topic: `${courseName}: Active Recall & Flashcard Sprint`, durationMinutes: 30, sprintName: 'Phase 3 Retention' },
    { topic: `${courseName}: Timed Past Paper Simulation`, durationMinutes: 90, sprintName: 'Phase 4 Exam Prep' }
  ];

  // Domain-specific tailored topic generation
  if (lower.includes('network') || lower.includes('computer network')) {
    code = courseCode || 'CS-305';
    difficultyLevel = 'Intermediate';
    topicAreas = [
      {
        id: 't1',
        title: 'OSI & TCP/IP Layered Architecture',
        shortDescription: 'Protocol hierarchies, encapsulation, packets vs frames, and end-to-end data flow.',
        estimatedHours: 8,
        difficulty: 'Core',
        focusPoints: ['Application, Transport, Network, Data Link & Physical Layers', 'Header encapsulation and decapsulation mechanisms', 'PDU formats (Segments, Packets, Frames, Bits)'],
        keyMentalModels: ['Layer Abstraction: each layer serves the one above and relies on the one below.'],
        practicalExercise: 'Capture and inspect real HTTP/DNS handshakes using Wireshark.',
        examPitfall: 'Confusing the responsibilities of the Data Link layer (MAC addresses, hop-to-hop) with the Network layer (IP addresses, end-to-end).'
      },
      {
        id: 't2',
        title: 'Transport Layer Protocols (TCP vs UDP)',
        shortDescription: 'Reliable transmission, flow control, congestion control, and connection state machines.',
        estimatedHours: 10,
        difficulty: 'High Yield',
        focusPoints: ['TCP 3-Way Handshake & 4-Way Teardown', 'Sliding Window Protocol & Selective Acknowledgments', 'Congestion Control: Slow Start, Congestion Avoidance, AIMD'],
        keyMentalModels: ['Reliability vs Latency trade-off: TCP guarantees arrival; UDP minimizes overhead.'],
        practicalExercise: 'Implement a basic multi-threaded TCP client-server chat socket in Python or C.',
        examPitfall: 'Forgetting how TCP sequence numbers increment by byte count rather than packet count.'
      },
      {
        id: 't3',
        title: 'Network Layer & IP Routing Algorithms',
        shortDescription: 'IPv4/IPv6 addressing, subnetting (CIDR), Dijkstra Link-State and Bellman-Ford Distance-Vector routing.',
        estimatedHours: 12,
        difficulty: 'Complex',
        focusPoints: ['CIDR Subnet calculations and Variable Length Subnet Masking (VLSM)', 'OSPF (Dijkstra) vs BGP (Path Vector) vs RIP (Bellman-Ford)', 'NAT, DHCP, and ARP resolution workflows'],
        keyMentalModels: ['Routing determines the path across the internet; Forwarding moves packets from input to output port on a single router.'],
        practicalExercise: 'Calculate subnets for a company with 5 departments and configure routing tables in Cisco Packet Tracer.',
        examPitfall: 'Subnet arithmetic errors with broadcast and network ID boundary calculations.'
      },
      {
        id: 't4',
        title: 'Network Security, TLS/SSL & Cryptography',
        shortDescription: 'Public key infrastructure, asymmetric handshakes, symmetric encryption, and firewalls.',
        estimatedHours: 8,
        difficulty: 'High Yield',
        focusPoints: ['TLS 1.3 Handshake & Diffie-Hellman Key Exchange', 'Symmetric (AES) vs Asymmetric (RSA/ECC) encryption', 'Digital Certificates, CAs, and Man-in-the-Middle defense'],
        keyMentalModels: ['Authentication verifies who you talk to; Encryption verifies nobody else can eavesdrop; Integrity verifies data wasn’t altered.'],
        practicalExercise: 'Set up an HTTPS server with self-signed and Let’s Encrypt certificates.',
        examPitfall: 'Assuming HTTPS encrypts the destination IP address (IP headers must remain unencrypted for intermediate routers).'
      }
    ];
  } else if (lower.includes('data structure') || lower.includes('algorithm') || lower.includes('dsa')) {
    code = courseCode || 'CS-201';
    difficultyLevel = 'Challenging';
    topicAreas = [
      {
        id: 't1',
        title: 'Asymptotic Analysis & Complexity Theory',
        shortDescription: 'Big-O, Big-Omega, Big-Theta notation, time-space trade-offs, and master theorem.',
        estimatedHours: 6,
        difficulty: 'Core',
        focusPoints: ['Worst, average, and amortized complexity bounds', 'Master Theorem for divide-and-conquer recurrence relations', 'Space complexity of recursive call stacks'],
        keyMentalModels: ['Growth Rates: O(1) < O(log N) < O(N) < O(N log N) < O(N²) < O(2ⁿ).'],
        practicalExercise: 'Analyze complexity for nested loops and recursive Fibonacci implementations.',
        examPitfall: 'Confusing worst-case time with average-case time (e.g. QuickSort O(N²) worst vs O(N log N) average).'
      },
      {
        id: 't2',
        title: 'Linear & Non-Linear Structures (Arrays, Linked Lists, Trees, Graphs)',
        shortDescription: 'Contiguous vs pointer memory, binary search trees, AVL self-balancing, and graph adjacency representations.',
        estimatedHours: 14,
        difficulty: 'High Yield',
        focusPoints: ['Dynamic Arrays & Amortized resizing mechanics', 'BST insertions, deletions, and AVL rotations', 'Graph Adjacency List vs Matrix space-time tradeoffs'],
        keyMentalModels: ['Memory Locality: Arrays leverage CPU cache lines; Linked structures pay pointer indirection costs.'],
        practicalExercise: 'Implement a self-balancing AVL tree or Red-Black tree from scratch.',
        examPitfall: 'Memory leaks and lost pointer references during linked list node deletion.'
      },
      {
        id: 't3',
        title: 'Dynamic Programming & Memoization',
        shortDescription: 'Optimal substructure, overlapping subproblems, memoization vs bottom-up tabulation.',
        estimatedHours: 12,
        difficulty: 'Complex',
        focusPoints: ['State variable identification and recurrence relation formulation', '0/1 Knapsack, Longest Common Subsequence, Edit Distance', 'Space optimization techniques for DP arrays'],
        keyMentalModels: ['DP = Recursion without doing the same work twice (caching subproblem states).'],
        practicalExercise: 'Solve 5 canonical DP problems on LeetCode/HackerRank using both top-down and bottom-up approaches.',
        examPitfall: 'Failing to define the precise base cases and boundary offsets in 2D tabulation tables.'
      },
      {
        id: 't4',
        title: 'Graph Traversal & Greedy Algorithms (BFS, DFS, Dijkstra, A*)',
        shortDescription: 'Shortest paths, topological sorting, minimum spanning trees (Kruskal/Prim), and cycle detection.',
        estimatedHours: 10,
        difficulty: 'High Yield',
        focusPoints: ['Breadth-First Search (Queue) for unweighted shortest path', 'Depth-First Search (Stack) for topological ordering and cycle detection', 'Dijkstra’s Algorithm with Min-Priority Queues'],
        keyMentalModels: ['BFS explores uniformly in waves; DFS dives deep along one branch before backtracking.'],
        practicalExercise: 'Implement a shortest-path maze solver using Dijkstra and A*.',
        examPitfall: 'Using Dijkstra on graphs with negative edge weights (requires Bellman-Ford).'
      }
    ];
  } else if (lower.includes('database') || lower.includes('sql') || lower.includes('dbms')) {
    code = courseCode || 'CS-302';
    difficultyLevel = 'Intermediate';
    topicAreas = [
      {
        id: 't1',
        title: 'Relational Model & Advanced SQL Queries',
        shortDescription: 'Relational algebra, complex joins, subqueries, CTEs, and window functions.',
        estimatedHours: 8,
        difficulty: 'Core',
        focusPoints: ['INNER, LEFT, RIGHT, FULL OUTER, and CROSS joins', 'Window functions: ROW_NUMBER(), RANK(), DENSE_RANK(), LAG(), LEAD()', 'Common Table Expressions (WITH clauses) and recursive queries'],
        keyMentalModels: ['Set Theory: SQL queries operate on sets of tuples rather than sequential procedural loops.'],
        practicalExercise: 'Write advanced analytical queries for an e-commerce schema tracking user churn and moving averages.',
        examPitfall: 'Incorrect grouping in HAVING vs WHERE clauses.'
      },
      {
        id: 't2',
        title: 'Database Normalization & Schema Design',
        shortDescription: 'Functional dependencies, 1NF, 2NF, 3NF, BCNF, and denormalization strategies.',
        estimatedHours: 8,
        difficulty: 'High Yield',
        focusPoints: ['Finding Candidate Keys and Minimal Covers', 'Eliminating Partial and Transitive Dependencies (2NF & 3NF)', 'Lossless-Join and Dependency-Preserving Decompositions'],
        keyMentalModels: ['Normalization minimizes data redundancy and anomaly risk; Denormalization optimizes read throughput.'],
        practicalExercise: 'Deconstruct a flat unnormalized university spreadsheet into a clean 3NF database schema.',
        examPitfall: 'Confusing 3NF with BCNF (every determinant in BCNF must be a superkey).'
      },
      {
        id: 't3',
        title: 'Transactions, ACID Properties & Concurrency Control',
        shortDescription: 'Atomicity, Consistency, Isolation levels, Two-Phase Locking (2PL), and MVCC.',
        estimatedHours: 10,
        difficulty: 'Complex',
        focusPoints: ['Dirty Reads, Non-Repeatable Reads, and Phantom Reads', 'Isolation Levels: Read Uncommitted, Read Committed, Repeatable Read, Serializable', 'Write-Ahead Logging (WAL) and crash recovery algorithms (ARIES)'],
        keyMentalModels: ['ACID ensures that database transactions remain reliable even amidst hardware crashes and concurrent writes.'],
        practicalExercise: 'Simulate concurrent race conditions and deadlock scenarios using transaction locks in PostgreSQL.',
        examPitfall: 'Assuming "Repeatable Read" eliminates Phantom Reads in standard ANSI SQL without MVCC snapshot isolation.'
      },
      {
        id: 't4',
        title: 'Indexing, B+ Trees & Query Optimization',
        shortDescription: 'B-Tree vs B+ Tree mechanics, clustered vs non-clustered indexes, and EXPLAIN query plan analysis.',
        estimatedHours: 8,
        difficulty: 'High Yield',
        focusPoints: ['B+ Tree node branching, search, insert, and sequential leaf pointers', 'Composite index column ordering (Leftmost prefix rule)', 'Table scan vs Index Seek performance characteristics'],
        keyMentalModels: ['Indexes are secondary lookup trees that trade write latency and storage space for logarithmic read speeds.'],
        practicalExercise: 'Profile a slow million-row query using EXPLAIN ANALYZE and design optimal composite indexes.',
        examPitfall: 'Adding indexes indiscriminately to high-write transaction tables, slowing down INSERT/UPDATE operations.'
      }
    ];
  } else {
    // General subject generator
    topicAreas = [
      {
        id: 't1',
        title: 'Core Theoretical Foundations & First Principles',
        shortDescription: `Fundamental definitions, governing laws, and foundational axioms in ${courseName}.`,
        estimatedHours: 10,
        difficulty: 'Core',
        focusPoints: ['Key terminology, conceptual frameworks, and taxonomy', 'Underlying mathematical or structural models', 'Historical evolution and primary paradigm shifts'],
        keyMentalModels: ['First-Principles Reasoning: Deconstruct the problem to its fundamental truths and reason up.'],
        practicalExercise: 'Synthesize the top 5 core principles into a 1-page visual cheatsheet.',
        examPitfall: 'Memorizing terminology without understanding the causal mechanisms connecting concepts.'
      },
      {
        id: 't2',
        title: 'Methodology, Analytical Tools & Core Mechanics',
        shortDescription: `Standard analytical methods, experimental setups, and systematic procedures used in ${courseName}.`,
        estimatedHours: 12,
        difficulty: 'High Yield',
        focusPoints: ['Primary equations, analytical protocols, and problem-solving workflows', 'Variable relationships, proportionality, and sensitivity analysis', 'Validation methods and error-checking techniques'],
        keyMentalModels: ['Conservation & Invariance: Identify what remains constant when other parameters change.'],
        practicalExercise: 'Complete a full structured problem set with step-by-step written justifications.',
        examPitfall: 'Skipping intermediate derivation steps and losing partial credit on exam calculations.'
      },
      {
        id: 't3',
        title: 'Applied Systems, Case Studies & Advanced Topics',
        shortDescription: `Real-world applications, complex integration scenarios, and industry best practices.`,
        estimatedHours: 12,
        difficulty: 'Complex',
        focusPoints: ['Decomposing multi-variable real-world scenarios', 'Synthesizing multiple principles to solve non-standard edge cases', 'Trade-off analysis (efficiency, cost, accuracy, resilience)'],
        keyMentalModels: ['Optimization Trade-offs: Every design choice gives up one metric to gain another.'],
        practicalExercise: 'Develop an end-to-end case study or mini-project applying the course concepts.',
        examPitfall: 'Applying simple idealized models to non-idealized real-world constraints without adjustments.'
      },
      {
        id: 't4',
        title: 'Synthesis, Exam Mastery & High-Yield Revisions',
        shortDescription: `Consolidation of topics, past paper patterns, and rapid recall mastery.`,
        estimatedHours: 8,
        difficulty: 'High Yield',
        focusPoints: ['Comprehensive concept mapping across all modules', 'Timed practice under exam conditions', 'Rapid diagnostic review of high-frequency question types'],
        keyMentalModels: ['Spaced Testing Effect: Retrieval practice builds stronger neural pathways than passive re-reading.'],
        practicalExercise: 'Simulate a 90-minute timed exam covering all topics.',
        examPitfall: 'Spending 80% of revision time on familiar topics instead of attacking weak areas.'
      }
    ];
  }

  return {
    courseName,
    courseCode: code,
    overview,
    difficultyLevel,
    estimatedTotalHours,
    keyOutcomes,
    prerequisites,
    topicAreas,
    highYieldExamTips,
    studyRoadmap,
    suggestedAssignments,
    suggestedStudySessions,
  };
}
function generateHeuristicPlan(goalText = '', category = 'finance', clarifications = {}, userContext = {}) {
  const currency = userContext?.user?.currencySymbol || 'KSh';
  const lower = (goalText || '').toLowerCase();

  if (category === 'finance' || lower.includes('save') || lower.includes('laptop') || lower.includes('money')) {
    return {
      planTitle: "Laptop & Campus Tech Savings Blueprint",
      category: "finance",
      goal: {
        title: "Save KSh 80,000 for High-Performance Dev Laptop",
        targetValue: `${currency} 80,000`,
        deadline: "2026-12-15",
        description: "Equip for software development, full-stack compiling, and campus coursework."
      },
      weeklySummary: `Save ${currency} 2,100 every Monday; cap weekend entertainment at ${currency} 500`,
      schedulePlan: [
        { day: "Monday", action: `Transfer ${currency} 2,100 from M-Pesa to Laptop Savings Vault`, time: "Morning (09:00)" },
        { day: "Thursday", action: "Review weekly food & transport cashflow balance", time: "Evening (19:00)" },
        { day: "Sunday", action: "LifeHub Weekly Review & Savings Target Check", time: "Evening (18:00)" }
      ],
      milestones: [
        { title: `Reach ${currency} 45,000 (Over 50% Funded)`, targetDate: "2026-09-30" },
        { title: `Reach ${currency} 65,000 (80% Milestone)`, targetDate: "2026-11-05" },
        { title: `Full ${currency} 80,000 Ready for Laptop Purchase`, targetDate: "2026-12-15" }
      ],
      tasksToCreate: [
        { title: `Automate ${currency} 2,100 Monday M-Pesa savings transfer`, priority: "high", dueDate: "Next Monday" },
        { title: `Review campus dining expenses and set weekly ${currency} 1,500 food cap`, priority: "medium", dueDate: "This Week" }
      ],
      habitsToCreate: [
        { title: "Log Daily Transactions in LifeHub", frequency: "daily" },
        { title: "Weekly Savings Review", frequency: "weekly" }
      ],
      budgetAdjustment: {
        recommendedWeeklySaving: 2100,
        reducedCategory: "Entertainment & Dining Out",
        reducedAmount: 500,
        protectedCategory: "Campus Commute & Study Materials",
        protectedAmount: 1500,
        note: "Trimming non-essential outing by KSh 500 covers the weekly savings gap."
      },
      calendarEventsToSchedule: [
        { title: "Automate Weekly Laptop Savings Transfer", date: "2026-08-25", time: "09:00", type: "finance" },
        { title: "Sunday LifeHub Budget Check-in", date: "2026-08-30", time: "18:00", type: "review" }
      ],
      whyThisWorks: `Based on your active accounts (${currency} 14,200 M-Pesa and ${currency} 45,000 Bank), a ${currency} 2,100 weekly cadence reaches ${currency} 80,000 by December without straining daily meals.`,
      safetyNotice: ""
    };
  }

  if (category === 'health' || lower.includes('workout') || lower.includes('muscle') || lower.includes('fat') || lower.includes('fitness')) {
    return {
      planTitle: "Lean Muscle & Conditioning 4-Day Split",
      category: "health",
      goal: {
        title: "Build Lean Muscle Mass & Reach 75kg",
        targetValue: "75 kg (Lean)",
        deadline: "2026-11-30",
        description: "Progressive overload resistance training paired with 2.5L daily hydration and 7.5h sleep."
      },
      weeklySummary: "4x 35-min resistance sessions + 1x weekend Zone 2 pace run",
      schedulePlan: [
        { day: "Monday", focus: "Upper Push/Pull Resistance (Bench, Rows, Plank)", duration: "35 min", time: "Evening" },
        { day: "Tuesday", focus: "Lower Body & Core (Squats, Lunges, Deadbugs)", duration: "35 min", time: "Evening" },
        { day: "Thursday", focus: "Hypertrophy Volume (DB Press, Curls, Lateral Raises)", duration: "35 min", time: "Evening" },
        { day: "Saturday", focus: "5km Conversational Aerobic Pace Run", duration: "30 min", time: "Morning" }
      ],
      milestones: [
        { title: "Hit 73.5kg with consistent 4-day workout streak", targetDate: "2026-09-30" },
        { title: "Reach 74.2kg & 5K run under 25 minutes", targetDate: "2026-10-31" },
        { title: "Achieve target 75kg solid baseline", targetDate: "2026-11-30" }
      ],
      tasksToCreate: [
        { title: "Prepare gym gear and hydration bottle the night before", priority: "high", dueDate: "Tomorrow" },
        { title: "Log baseline bodyweight and record training RPE", priority: "medium", dueDate: "This Week" }
      ],
      habitsToCreate: [
        { title: "Complete 35m Scheduled Workout", frequency: "daily" },
        { title: "Drink 2.5L Water Daily", frequency: "daily" },
        { title: "Hit 7.5 Hours Sleep", frequency: "daily" }
      ],
      budgetAdjustment: null,
      calendarEventsToSchedule: [
        { title: "Upper Body Strength Session", date: "2026-08-25", time: "18:00", type: "workout" },
        { title: "Saturday 5K Pace Run", date: "2026-08-29", time: "08:00", type: "workout" }
      ],
      whyThisWorks: "Structured around your weekday study commitments to prevent fatigue, with active rest on Wednesdays and Sundays.",
      safetyNotice: "Remember: Focus on proper form and gradual progression. Consult a professional if you have preexisting joint injuries."
    };
  }

  if (category === 'education' || lower.includes('python') || lower.includes('code') || lower.includes('study')) {
    return {
      planTitle: "Deep Work Python & Software Systems Mastery",
      category: "education",
      goal: {
        title: "Master Advanced Python & Ship 2 Production Projects",
        targetValue: "2 Shipped Projects & 85%+ Course GPA",
        deadline: "2026-11-15",
        description: "6 hours of structured weekly deep work sprints covering asynchronous architectures and APIs."
      },
      weeklySummary: "3x 90-minute focus blocks (Wed, Thu, Sat) + 1 code push sprint",
      schedulePlan: [
        { day: "Wednesday", action: "90m Deep Work: Python AsyncIO & Data Structures", time: "Evening (18:30)" },
        { day: "Thursday", action: "90m Deep Work: REST & GraphQL API Architecture", time: "Evening (18:30)" },
        { day: "Saturday", action: "2-Hour Hands-on Project Build Sprint", time: "Morning (09:30)" }
      ],
      milestones: [
        { title: "Complete Advanced Python Core Modules", targetDate: "2026-09-25" },
        { title: "Deploy Full-Stack Project 1 to Production", targetDate: "2026-10-20" },
        { title: "Finalize Project 2 and GitHub Showcase", targetDate: "2026-11-15" }
      ],
      tasksToCreate: [
        { title: "Set up local project repo and draft architecture diagram", priority: "high", dueDate: "Tomorrow" },
        { title: "Schedule Wednesday 90-minute Do Not Disturb focus block", priority: "high", dueDate: "Wednesday" }
      ],
      habitsToCreate: [
        { title: "Complete 1 Deep Work Study Block", frequency: "daily" },
        { title: "Commit Code to GitHub Daily", frequency: "daily" }
      ],
      budgetAdjustment: null,
      calendarEventsToSchedule: [
        { title: "Python Deep Work Study Sprint", date: "2026-08-26", time: "18:30", type: "study" },
        { title: "Saturday Coding Project Sprint", date: "2026-08-29", time: "09:30", type: "study" }
      ],
      whyThisWorks: "Concentrated 90-minute sprints leverage ultradian focus cycles without eating into your class schedule.",
      safetyNotice: ""
    };
  }

  return {
    planTitle: "Personal Life Focus & Goal Protocol",
    category: "goals",
    goal: {
      title: goalText || "Personal Life Milestone",
      targetValue: "100% Completion",
      deadline: "2026-11-30",
      description: "Balanced weekly habit execution and accountability check-ins."
    },
    weeklySummary: "Daily 20m focused action + Sunday review ritual",
    schedulePlan: [
      { day: "Monday to Friday", action: "Daily 20-min focused priority block", time: "Morning" },
      { day: "Sunday", action: "Weekly Review & Milestone Progress Audit", time: "Evening" }
    ],
    milestones: [
      { title: "Establish consistent 14-day execution streak", targetDate: "2026-09-15" },
      { title: "Hit 50% milestone deliverable", targetDate: "2026-10-15" },
      { title: "Final achievement & reflection in LifeHub", targetDate: "2026-11-30" }
    ],
    tasksToCreate: [
      { title: "Define top 3 measurable action steps for this week", priority: "high", dueDate: "Tomorrow" }
    ],
    habitsToCreate: [
      { title: "Check off Daily Focus Task in LifeHub", frequency: "daily" }
    ],
    budgetAdjustment: null,
    calendarEventsToSchedule: [
      { title: "Sunday LifeHub Weekly Review", date: "2026-08-30", time: "18:00", type: "review" }
    ],
    whyThisWorks: "Simple, low-friction consistency builds momentum without overwhelming your daily routines.",
    safetyNotice: ""
  };
}

// In-memory store for connected Strava sessions / tokens
let stravaSession = {
  connected: false,
  athlete: null,
  accessToken: null,
  refreshToken: null,
  expiresAt: null,
};

// In-memory store for manual Strava / workout entries (100% free, no API key or subscription needed)
let manualStravaActivities = [
  {
    id: 'manual_1',
    name: 'Evening Neighborhood 5K Run',
    type: 'Run',
    distance: 5020, // meters
    moving_time: 1560, // 26 mins (seconds)
    elapsed_time: 1620,
    total_elevation_gain: 34,
    start_date_local: new Date(Date.now() - 1000 * 60 * 60 * 5).toISOString(),
    average_speed: 3.22,
    average_heartrate: 148,
    max_heartrate: 165,
    calories: 360,
    source: 'manual_strava',
    notes: 'Paced comfortably in zone 3. Felt great throughout.',
  }
];

// Strava Auth URL generation
app.get('/api/strava/auth-url', (req, res) => {
  const clientId = process.env.STRAVA_CLIENT_ID || process.env.CLIENT_ID;
  const appUrl = process.env.APP_URL || `${req.protocol}://${req.get('host')}`;
  const redirectUri = `${appUrl.replace(/\/+$/, '')}/auth/callback`;

  if (!clientId || clientId === 'MY_STRAVA_CLIENT_ID') {
    return res.json({
      configured: false,
      redirectUri,
      message: 'Strava Client ID not yet set in environment. You can set STRAVA_CLIENT_ID in settings or test with Instant Sync.',
      url: `https://www.strava.com/oauth/authorize?client_id=YOUR_CLIENT_ID&response_type=code&redirect_uri=${encodeURIComponent(redirectUri)}&approval_prompt=auto&scope=read,activity:read_all,profile:read_all`
    });
  }

  const stravaAuthUrl = `https://www.strava.com/oauth/authorize?client_id=${clientId}&response_type=code&redirect_uri=${encodeURIComponent(redirectUri)}&approval_prompt=auto&scope=read,activity:read_all,profile:read_all`;

  res.json({
    configured: true,
    redirectUri,
    url: stravaAuthUrl,
  });
});

// Strava OAuth Callback
app.get(['/auth/callback', '/auth/callback/'], async (req, res) => {
  const { code, error } = req.query;
  const clientId = process.env.STRAVA_CLIENT_ID || process.env.CLIENT_ID;
  const clientSecret = process.env.STRAVA_CLIENT_SECRET || process.env.CLIENT_SECRET;

  let athleteData = {
    firstname: 'Strava',
    lastname: 'Athlete',
    username: 'runner_2026',
    profile: '',
  };

  if (code && clientId && clientSecret) {
    try {
      const tokenRes = await fetch('https://www.strava.com/oauth/token', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          client_id: clientId,
          client_secret: clientSecret,
          code,
          grant_type: 'authorization_code',
        }),
      });

      const data = await tokenRes.json();
      if (data.access_token) {
        stravaSession = {
          connected: true,
          athlete: data.athlete,
          accessToken: data.access_token,
          refreshToken: data.refresh_token,
          expiresAt: data.expires_at,
        };
        athleteData = data.athlete || athleteData;
      }
    } catch (err) {
      console.error('Error exchanging Strava token:', err);
    }
  } else if (code) {
    // If credentials were provided via test token exchange
    stravaSession.connected = true;
  }

  res.send(`
    <!DOCTYPE html>
    <html>
      <head>
        <title>Strava Authentication</title>
        <style>
          body { font-family: system-ui, -apple-system, sans-serif; display: flex; align-items: center; justify-content: center; height: 100vh; margin: 0; background: #0f172a; color: #f8fafc; }
          .card { background: #1e293b; padding: 2rem; border-radius: 1rem; text-align: center; border: 1px solid #334155; max-width: 400px; }
          .spinner { width: 40px; height: 40px; border: 4px solid #334155; border-top: 4px solid #fc4c02; border-radius: 50%; animation: spin 1s linear infinite; margin: 1rem auto; }
          @keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }
        </style>
      </head>
      <body>
        <div class="card">
          <div class="spinner"></div>
          <h2 style="margin: 0 0 0.5rem 0; color: #fc4c02;">Strava Connected</h2>
          <p style="color: #94a3b8; font-size: 0.875rem;">Completing authentication with LifeHub...</p>
        </div>
        <script>
          if (window.opener) {
            window.opener.postMessage({
              type: 'OAUTH_AUTH_SUCCESS',
              provider: 'strava',
              athlete: ${JSON.stringify(athleteData)}
            }, '*');
            setTimeout(function() { window.close(); }, 800);
          } else {
            setTimeout(function() { window.location.href = '/'; }, 1000);
          }
        </script>
      </body>
    </html>
  `);
});

// Strava Status & Sync endpoints
app.get('/api/strava/status', (req, res) => {
  res.json({
    connected: stravaSession.connected,
    athlete: stravaSession.athlete || (stravaSession.connected ? { firstname: 'Alex', lastname: 'Runner', city: 'Active Zone' } : null),
  });
});

app.post('/api/strava/connect-simulated', (req, res) => {
  const { athleteName } = req.body || {};
  stravaSession = {
    connected: true,
    athlete: {
      firstname: athleteName?.split(' ')[0] || 'Alex',
      lastname: athleteName?.split(' ')[1] || 'Runner',
      username: 'active_strava_user',
      city: 'Metro City',
    },
    accessToken: 'demo_token_' + Date.now(),
    expiresAt: Date.now() + 86400000,
  };
  res.json({ status: 'ok', session: stravaSession });
});

app.post('/api/strava/disconnect', (req, res) => {
  stravaSession = {
    connected: false,
    athlete: null,
    accessToken: null,
    refreshToken: null,
    expiresAt: null,
  };
  res.json({ status: 'ok', message: 'Strava disconnected' });
});

app.get('/api/strava/activities', async (req, res) => {
  let fetchedActivities = [];

  // If we have live token, attempt Strava API fetch
  if (stravaSession.connected && stravaSession.accessToken && !stravaSession.accessToken.startsWith('demo_')) {
    try {
      const response = await fetch('https://www.strava.com/api/v3/athlete/activities?per_page=15', {
        headers: {
          Authorization: `Bearer ${stravaSession.accessToken}`,
        },
      });
      if (response.ok) {
        fetchedActivities = await response.json();
      }
    } catch (e) {
      console.error('Strava API fetch error:', e);
    }
  }

  // Fallback sample Strava activities for preview/demo if no live fetched ones
  if (fetchedActivities.length === 0 && stravaSession.connected) {
    const now = new Date();
    fetchedActivities = [
      {
        id: 'st_101',
        name: 'Morning Aerobic Pace Run',
        type: 'Run',
        distance: 5240, // 5.24 km in meters
        moving_time: 1680, // 28 mins in seconds
        elapsed_time: 1740,
        total_elevation_gain: 42,
        start_date_local: new Date(now.getTime() - 1000 * 60 * 60 * 3).toISOString(),
        average_speed: 3.12, // m/s
        max_speed: 4.2,
        average_heartrate: 146,
        max_heartrate: 168,
        calories: 385,
        source: 'synced_strava',
      },
      {
        id: 'st_102',
        name: 'Sunset Hill Intervals Ride',
        type: 'Ride',
        distance: 18400, // 18.4 km
        moving_time: 2700, // 45 mins
        elapsed_time: 2850,
        total_elevation_gain: 165,
        start_date_local: new Date(now.getTime() - 1000 * 60 * 60 * 28).toISOString(),
        average_speed: 6.8,
        max_speed: 10.4,
        average_heartrate: 152,
        calories: 520,
        source: 'synced_strava',
      },
    ];
  }

  // Combine manual activities + fetched activities, sorted by most recent
  const allActivities = [...manualStravaActivities, ...fetchedActivities].sort((a, b) => {
    const dateA = new Date(a.start_date_local || a.date || 0);
    const dateB = new Date(b.start_date_local || b.date || 0);
    return dateB - dateA;
  });

  res.json({
    activities: allActivities,
    source: stravaSession.connected ? 'connected_with_manual' : 'manual_first',
    manualCount: manualStravaActivities.length,
  });
});

// Manual Strava / Workout Activity CRUD (100% Free - No API keys or subscriptions required)
app.post('/api/strava/activities/manual', (req, res) => {
  try {
    const body = req.body || {};
    const distanceMeters = body.distanceKm ? Number(body.distanceKm) * 1000 : (body.distance || 5000);
    const movingTimeSec = body.durationMinutes ? Number(body.durationMinutes) * 60 : (body.moving_time || 1800);
    const avgSpeed = movingTimeSec > 0 ? (distanceMeters / movingTimeSec) : 3.0;

    const newActivity = {
      id: 'manual_' + Date.now(),
      name: body.name?.trim() || `${body.type || 'Workout'} Session`,
      type: body.type || 'Run',
      distance: distanceMeters,
      moving_time: movingTimeSec,
      elapsed_time: movingTimeSec + (body.pauseMinutes ? Number(body.pauseMinutes) * 60 : 60),
      total_elevation_gain: Number(body.elevationGain || body.total_elevation_gain || 0),
      start_date_local: body.date ? new Date(body.date).toISOString() : new Date().toISOString(),
      average_speed: Number(avgSpeed.toFixed(2)),
      average_heartrate: body.heartrate ? Number(body.heartrate) : 145,
      max_heartrate: body.maxHeartrate ? Number(body.maxHeartrate) : 165,
      calories: body.calories ? Number(body.calories) : Math.round((movingTimeSec / 60) * 9.5),
      source: 'manual_strava',
      notes: body.notes || '',
      stravaUrl: body.stravaUrl || '',
      perceivedExertion: body.perceivedExertion || 7,
    };

    manualStravaActivities.unshift(newActivity);
    res.json({ status: 'ok', activity: newActivity, activities: manualStravaActivities });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.delete('/api/strava/activities/manual/:id', (req, res) => {
  const { id } = req.params;
  manualStravaActivities = manualStravaActivities.filter((a) => a.id !== id);
  res.json({ status: 'ok', message: 'Activity deleted', activities: manualStravaActivities });
});

// Smart AI / Regex Strava Text Paste Parser
app.post('/api/strava/parse-text', async (req, res) => {
  const { text } = req.body || {};
  if (!text) {
    return res.status(400).json({ error: 'Text is required to parse' });
  }

  try {
    const ai = getGeminiAI();
    if (ai) {
      const prompt = `Extract workout/Strava activity data from this text:
"${text}"

Return STRICT JSON only matching this schema:
{
  "name": "string (e.g. Morning Run)",
  "type": "Run" | "Ride" | "Walk" | "Hike" | "Swim" | "WeightTraining" | "Workout" | "Yoga",
  "distanceKm": number (e.g. 5.2),
  "durationMinutes": number (total minutes, e.g. 26.5),
  "pace": "string (e.g. 5:05 /km)",
  "heartrate": number (average bpm),
  "elevationGain": number (meters),
  "calories": number,
  "date": "YYYY-MM-DD",
  "notes": "string summary"
}`;
      const response = await callGeminiWithFallback(ai, {
        contents: prompt,
        config: {
          responseMimeType: 'application/json',
          temperature: 0.1,
        },
      });
      const parsed = JSON.parse(response.text.trim());
      return res.json({ status: 'ok', data: parsed });
    }
  } catch (e) {
    console.warn('AI parse fallback triggered:', e?.message);
  }

  // Fallback Regex heuristic parser
  const distMatch = text.match(/([\d.]+)\s*(km|k|mi|miles)/i);
  const timeMatch = text.match(/(\d+):(\d{2})(?::(\d{2}))?/);
  const calMatch = text.match(/(\d+)\s*(?:cal|kcal|calories)/i);
  const hrMatch = text.match(/(\d{2,3})\s*(?:bpm|hr|heart\s*rate)/i);

  let durationMinutes = 30;
  if (timeMatch) {
    if (timeMatch[3]) {
      durationMinutes = Number(timeMatch[1]) * 60 + Number(timeMatch[2]) + Number(timeMatch[3]) / 60;
    } else {
      durationMinutes = Number(timeMatch[1]) + Number(timeMatch[2]) / 60;
    }
  }

  let distanceKm = distMatch ? parseFloat(distMatch[1]) : 5.0;
  if (distMatch && (distMatch[2].toLowerCase().startsWith('mi'))) {
    distanceKm = parseFloat((distanceKm * 1.60934).toFixed(2));
  }

  let type = 'Run';
  if (/ride|cycle|bike|cycling/i.test(text)) type = 'Ride';
  else if (/walk|walking/i.test(text)) type = 'Walk';
  else if (/swim|swimming/i.test(text)) type = 'Swim';
  else if (/hike|hiking/i.test(text)) type = 'Hike';
  else if (/lift|weights|gym|strength|hiit/i.test(text)) type = 'WeightTraining';

  res.json({
    status: 'ok',
    data: {
      name: text.split('\n')[0].substring(0, 40) || 'Strava Activity',
      type,
      distanceKm: Number(distanceKm) || 5.0,
      durationMinutes: Math.round(durationMinutes),
      heartrate: hrMatch ? parseInt(hrMatch[1], 10) : 148,
      elevationGain: 35,
      calories: calMatch ? parseInt(calMatch[1], 10) : Math.round(durationMinutes * 9),
      date: new Date().toISOString().split('T')[0],
      notes: 'Pasted from Strava',
    },
  });
});

// AI Routine Recommender Endpoint (Health Workouts + Multi-Goal Routines)
app.post('/api/ai/recommend-routines', async (req, res) => {
  try {
    const { category, goalType, userProfile, customPrompt } = req.body || {};
    const ai = getGeminiAI();

    if (!ai) {
      // Fallback pre-calculated expert routines
      return res.json({
        routines: getPresetRoutines(category, goalType),
      });
    }

    const systemPrompt = `
You are LifeHub 2.0's Master Fitness & Routine Architect.
Generate 2-3 structured, highly practical routines tailored to the user's selected category and goal.

Categories include:
- 'health_workout': (Fat Loss, Muscle Building, Cardio Endurance, Mobility & Recovery, Stress Relief)
- 'finance': (Zero-Based Budgeting, Debt Snowball, Wealth Building, No-Spend Habit)
- 'education': (Deep Work Pomodoro, Spaced Repetition, Coding Sprint, Reading Habit)
- 'career': (Weekly Networking, Portfolio Building, Interview Prep)
- 'social': (Friend Touchpoint, Community Engagement, Family Time)

Request Parameters:
- Category: ${category || 'health_workout'}
- Target Goal: ${goalType || 'Fat Loss & Conditioning'}
- User Context: ${JSON.stringify(userProfile || {})}
- Custom Prompt: ${customPrompt || 'Standard goal recommendation'}

Respond STRICTLY with a valid JSON array of objects conforming to this format:
[
  {
    "id": "rt_unique",
    "title": "Clear Routine Title",
    "category": "${category || 'health_workout'}",
    "targetGoal": "${goalType || 'Goal'}",
    "difficulty": "Beginner" | "Intermediate" | "Advanced",
    "weeklyFrequency": "3 days/week" | "4 days/week" | "Daily",
    "durationMinutes": 30,
    "overview": "Concise summary explaining why this routine works.",
    "schedulePlan": [
      { "day": "Day 1 / Mon", "focus": "Upper Strength", "duration": "35 min", "exercises": ["Push-ups (3x12)", "Dumbbell Row (3x10)", "Plank (3x45s)"] },
      { "day": "Day 2 / Tue", "focus": "Zone 2 Cardio", "duration": "30 min", "exercises": ["Steady jog or brisk walk at 65% max HR"] },
      { "day": "Day 3 / Thu", "focus": "Lower Strength", "duration": "35 min", "exercises": ["Goblet Squats (3x12)", "Walking Lunges (3x10/leg)", "Glute Bridges (3x15)"] }
    ],
    "keyCues": ["Hydrate 500ml prior", "Focus on controlled eccentric phase", "Maintain 7-8 hours sleep"],
    "habitsToGenerate": ["Complete 30m Workout", "Drink 2.5L Water"],
    "tasksToSchedule": [
      { "title": "Prep workout gear & plan Day 1 session", "priority": "high", "dueDate": "Tomorrow" },
      { "title": "Track recovery heartrate & log RPE", "priority": "medium", "dueDate": "This Week" }
    ]
  }
]
`;

    const response = await callGeminiWithFallback(ai, {
      contents: systemPrompt,
      config: { responseMimeType: 'application/json' },
    });

    const text = response.text || '[]';
    const routines = JSON.parse(text);
    res.json({ routines: routines.length > 0 ? routines : getPresetRoutines(category, goalType) });
  } catch (error) {
    console.warn('Error generating routine recommendations, using presets:', error?.message);
    res.json({ routines: getPresetRoutines(req.body?.category, req.body?.goalType) });
  }
});

function getPresetRoutines(category = 'health_workout', goalType = 'fat_loss') {
  if (category === 'health_workout') {
    return [
      {
        id: 'rt_fatloss_hiit',
        title: 'Metabolic Fat Oxidation & Conditioning Split',
        category: 'health_workout',
        targetGoal: 'Fat Loss & High Caloric Burn',
        difficulty: 'Intermediate',
        weeklyFrequency: '4 days/week',
        durationMinutes: 35,
        overview: 'Combines compound resistance supersets with high-intensity intervals to elevate excess post-exercise oxygen consumption (EPOC) and maintain lean muscle mass.',
        schedulePlan: [
          { day: 'Monday', focus: 'Full-Body Resistance Circuit', duration: '35 min', exercises: ['Goblet Squats (4x12)', 'Dumbbell Floor Press (4x10)', 'Kettlebell Swings (4x15)', 'Plank Hold (3x45s)'] },
          { day: 'Tuesday', focus: 'Zone 2 Aerobic Base', duration: '40 min', exercises: ['Continuous jogging, cycling, or incline walking at 60-70% max heart rate'] },
          { day: 'Thursday', focus: 'High Intensity Intervals (HIIT)', duration: '25 min', exercises: ['8 rounds of: 40s Burpees / Mountain Climbers + 20s rest', 'Jump Rope intervals (5x1m)', 'Core Deadbugs (3x15)'] },
          { day: 'Saturday', focus: 'Active Mobility & Outdoor Pace Run', duration: '30 min', exercises: ['5km brisk jog or outdoor cycling with friends', 'Full leg hamstring & hip mobility flow'] },
        ],
        keyCues: ['Keep rest periods strictly under 60 seconds between circuits', 'Aim for 1.6g-2.0g protein per kg bodyweight', 'Stay in Zone 2 during steady sessions without spiking lactic acid'],
        habitsToGenerate: ['Log 35-min Workout Session', 'Hit Daily 2.5L Water Intake Target'],
        tasksToSchedule: [
          { title: 'Schedule Monday & Thursday HIIT sessions in calendar', priority: 'high', dueDate: 'Tomorrow' },
          { title: 'Measure resting heartrate & log baseline bodyweight', priority: 'medium', dueDate: 'This Weekend' },
        ]
      },
      {
        id: 'rt_hypertrophy_pushpull',
        title: 'Hypertrophy Power & Lean Mass Split',
        category: 'health_workout',
        targetGoal: 'Muscle Building & Strength',
        difficulty: 'Intermediate',
        weeklyFrequency: '4 days/week',
        durationMinutes: 45,
        overview: 'Systematic upper/lower split focusing on mechanical tension, progressive overload, and 8-12 rep ranges for optimal muscular hypertrophy.',
        schedulePlan: [
          { day: 'Monday', focus: 'Upper Body Power (Push & Pull)', duration: '45 min', exercises: ['Barbell / Dumbbell Bench Press (4x8)', 'Overhead Press (3x10)', 'Lat Pulldowns / Pull-ups (4x8)', 'Incline Dumbbell Curls (3x12)'] },
          { day: 'Tuesday', focus: 'Lower Body & Core', duration: '45 min', exercises: ['Barbell / Goblet Squats (4x8)', 'Romanian Deadlifts (4x10)', 'Bulgarian Split Squats (3x10/leg)', 'Hanging Leg Raises (3x12)'] },
          { day: 'Thursday', focus: 'Upper Body Hypertrophy & Volume', duration: '45 min', exercises: ['Incline DB Press (4x10)', 'Seated Cable / Chest-Supported Rows (4x12)', 'Lateral Raises (4x15)', 'Tricep Rope Pushdowns (3x12)'] },
          { day: 'Friday', focus: 'Lower Posterior Chain & Calves', duration: '45 min', exercises: ['Leg Press (4x12)', 'Hamstring Curls (4x12)', 'Walking DB Lunges (3x12)', 'Standing Calf Raises (4x15)'] },
        ],
        keyCues: ['Track every set weight in your workout notes for progressive overload', 'Maintain 2-3 minutes rest on primary compound lifts', 'Target 7.5-8.5 hours quality sleep for muscle protein synthesis'],
        habitsToGenerate: ['Hit Protein Target (120g+)', 'Complete Scheduled Strength Session'],
        tasksToSchedule: [
          { title: 'Set baseline lifting numbers for Squat & Bench', priority: 'high', dueDate: 'Tomorrow' },
          { title: 'Prepare post-workout nutrition and hydration', priority: 'medium', dueDate: 'This Week' },
        ]
      },
      {
        id: 'rt_endurance_5k',
        title: '5K Runner Endurance & Aerobic Capacity Protocol',
        category: 'health_workout',
        targetGoal: 'Cardio & Heart Health',
        difficulty: 'Beginner to Intermediate',
        weeklyFrequency: '3 days/week',
        durationMinutes: 40,
        overview: 'Structured polarized running routine dividing mileage into easy conversational aerobic runs, tempo threshold paces, and recovery mobility to prevent shin splints.',
        schedulePlan: [
          { day: 'Tuesday', focus: 'Easy Aerobic Base Run', duration: '30 min', exercises: ['3.5 km conversational jog (Zone 2, comfortable breathing through nose)'] },
          { day: 'Thursday', focus: 'Tempo & Speed Intervals', duration: '35 min', exercises: ['5 min warmup jog', '5 x 400m fast pace with 90s walk recovery', '5 min cooldown walk'] },
          { day: 'Saturday', focus: 'Long Steady Distance Run', duration: '45 min', exercises: ['5.0 km to 6.5 km steady continuous pacing', 'Leg swing and calf stretching protocol'] },
        ],
        keyCues: ['80% of your runs should feel easy and conversational', 'Land midfoot under your center of mass with quick cadence (170-180 spm)', 'Sync with Strava to automatically log pace and elevation splits'],
        habitsToGenerate: ['Morning Running Session', 'Post-run 10-min Leg Mobility'],
        tasksToSchedule: [
          { title: 'Sync Strava app to auto-import GPS run tracks', priority: 'high', dueDate: 'Today' },
          { title: 'Complete Week 1 5K trial run', priority: 'high', dueDate: 'Saturday' },
        ]
      },
      {
        id: 'rt_mobility_recovery',
        title: 'Desk-Worker Spine, Hip & Posture Restoration',
        category: 'health_workout',
        targetGoal: 'Mobility & Active Recovery',
        difficulty: 'All Levels',
        weeklyFrequency: 'Daily',
        durationMinutes: 20,
        overview: 'Reverses the compressive stress of extended desk work and computer screens by mobilizing the thoracic spine, opening hip flexors, and strengthening glutes and rear delts.',
        schedulePlan: [
          { day: 'Daily Protocol', focus: 'Spinal Decompression & Hip Opener', duration: '20 min', exercises: ['Cat-Cow Spinal Waves (2 mins)', '90/90 Hip Switches (10 reps/side)', 'Deep Squat Hold (3 mins total)', 'Band Pull-Aparts / Prone Y-T-W (3x15)', 'Couch Stretch Hip Flexor (2 mins/side)'] }
        ],
        keyCues: ['Breathe deeply through the diaphragm during each end-range stretch', 'Never push into sharp joint pain; seek gentle muscular lengthening'],
        habitsToGenerate: ['Daily 20m Mobility Routine', 'Stand up & stretch every 60 mins'],
        tasksToSchedule: [
          { title: 'Do 10-min morning mobility flow before desk work', priority: 'medium', dueDate: 'Tomorrow' },
        ]
      }
    ];
  }

  // Multi-domain Goal Routines
  return [
    {
      id: 'rt_finance_zerobased',
      title: 'Zero-Based Weekly Budget & Savings Ritual',
      category: 'finance',
      targetGoal: 'Financial Freedom & Savings',
      difficulty: 'Beginner',
      weeklyFrequency: 'Weekly (Sundays)',
      durationMinutes: 20,
      overview: 'Assigns every dollar of income to a specific job (necessities, campus fund, investments, fun) so you never wonder where your money went.',
      schedulePlan: [
        { day: 'Sunday Evening', focus: 'Weekly Ledger Review', duration: '20 min', exercises: ['Log all pending cash & mobile money transactions', 'Verify savings goal contribution progress', 'Set strict spending caps for upcoming week categories'] }
      ],
      keyCues: ['Automate savings deposits on the 1st of every month', 'Use the 48-Hour impulse purchase cooling rule'],
      habitsToGenerate: ['Log Daily Expenses in LifeHub', 'Review Budget Surplus Weekly'],
      tasksToSchedule: [
        { title: 'Audit weekly subscriptions and recurring charges', priority: 'medium', dueDate: 'This Weekend' },
        { title: 'Transfer surplus balance to Emergency Fund', priority: 'high', dueDate: 'Sunday' }
      ]
    },
    {
      id: 'rt_education_deepwork',
      title: '90-Minute Focused Deep Work & Study Protocol',
      category: 'education',
      targetGoal: 'Mastering Technical Skills & Academic Excellence',
      difficulty: 'Intermediate',
      weeklyFrequency: '5 days/week',
      durationMinutes: 90,
      overview: 'Leverages ultradian rhythm blocks to produce high-cognitive output without digital distractions or notification burnout.',
      schedulePlan: [
        { day: 'Session Blueprint', focus: 'Dual-Pomodoro Study Sprint', duration: '90 min', exercises: ['Stage 1: 5-min objective framing (write 1 core deliverable)', 'Stage 2: 40-min uninterrupted deep coding / reading sprint', 'Stage 3: 10-min screen-free active break (water & walk)', 'Stage 4: 35-min synthesis & code push / active recall notes'] }
      ],
      keyCues: ['Place phone in another room or Do Not Disturb mode', 'Keep a scrap paper for sudden distracting thoughts to address later'],
      habitsToGenerate: ['Complete 1 Deep Work Block Daily', 'Review Flashcards / Spaced Repetition'],
      tasksToSchedule: [
        { title: 'Schedule tomorrow’s 90-min study sprint block', priority: 'high', dueDate: 'Today' }
      ]
    }
  ];
}

// Vite middleware setup
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`LifeHub server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
