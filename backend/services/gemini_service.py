import os
import json
from google import genai

def get_gemini_client():
    api_key = os.getenv('GEMINI_API_KEY')
    if not api_key or api_key == 'MY_GEMINI_API_KEY':
        return None
    return genai.Client(api_key=api_key)

def generate_ai_chat(message: str, context_summary: str = "") -> str:
    client = get_gemini_client()
    if not client:
        return (
            f'I received your note: "{message}". As your LifeHub Assistant, I recommend keeping your focus on '
            'your top 3 goals: Campus Fund savings, React mastery, and job applications. (Note: Add GEMINI_API_KEY for live AI responses).'
        )

    system_instruction = (
        'You are "LifeHub AI", the intelligent, empathetic, and pragmatic personal life assistant for the user.\n'
        'Your core philosophy is: "LifeHub doesn\'t live your life for you. It helps you understand your life, make better decisions, and keep track of the journey."\n'
        'You assist across 5 core life domains: Finance, Education, Health, Social & Memories, and Goals.\n'
        'Rule: Always be concise, actionable, encouraging, and supportive. Emphasize user agency: "I suggest, you decide."\n'
        f'Current User Context:\n{context_summary or "User is managing personal goals, finances, learning and wellbeing."}'
    )

    prompt = f"System Context: {system_instruction}\nUser Message: {message}"

    try:
        response = client.models.generate_content(
            model="gemini-3.7-flash",
            contents=prompt,
        )
        return response.text or "I'm here to support your goals. What would you like to review next?"
    except Exception as e:
        print(f"Gemini API error: {e}")
        return "I had a momentary glitch reaching my AI core. Let's try that again!"

def generate_proactive_insights(context_data: dict) -> list:
    client = get_gemini_client()
    if not client:
        return [
            {
                "id": "gen_default",
                "area": "finance",
                "title": "Weekly Budget Checkpoint",
                "observation": "Your recent expenses show active learning and daily living items.",
                "recommendation": "Review your upcoming savings goals to stay ahead of your milestones.",
                "status": "pending"
            }
        ]

    prompt = f"""
Analyze the following user life dashboard state and generate 2-3 personalized, highly actionable insights.
User Data JSON:
{json.dumps(context_data, indent=2)}

Return a strict JSON array of objects with these exact keys:
[
  {{
    "id": "sug_timestamp",
    "area": "finance" | "education" | "health" | "social" | "goals",
    "title": "Short Catchy Title",
    "observation": "Specific pattern noticed in their data",
    "recommendation": "Concrete suggestion for user to accept, edit, or ignore",
    "status": "pending"
  }}
]
"""
    try:
        response = client.models.generate_content(
            model="gemini-3.7-flash",
            contents=prompt,
            config={"response_mime_type": "application/json"}
        )
        text = response.text or "[]"
        return json.loads(text)
    except Exception as e:
        print(f"Gemini Insights error: {e}")
        return []

def clarify_goal_service(goal_text: str, category: str, user_context: dict) -> dict:
    client = get_gemini_client()
    if client:
        try:
            prompt = f"""You are LifeHub's Life Operating System Architect.
A user stated their goal: "{goal_text or 'Improve my life'}" in category "{category or 'general'}".
User Context: {json.dumps(user_context or {})}

Do NOT make blind assumptions. Generate 2 to 4 quick clarifying questions with multi-choice quick-select options so the user can easily clarify their intent before you build their structured plan.

Return STRICT JSON:
{{
  "summary": "Short empathetic confirmation",
  "questions": [
    {{
      "id": "q1",
      "question": "What is your primary target?",
      "options": ["Option A", "Option B", "Option C", "Custom"]
    }}
  ]
}}"""
            response = client.models.generate_content(
                model="gemini-3.7-flash",
                contents=prompt,
                config={"response_mime_type": "application/json"}
            )
            return json.loads(response.text)
        except Exception as e:
            print(f"Clarify goal error: {e}")
            
    return {
        "summary": "Let's personalize this goal to your real weekly schedule and constraints.",
        "questions": [
            {
                "id": "time_commitment",
                "question": "How much time can you commit each week?",
                "options": ["2-3 hours / week", "4-6 hours / week", "Daily 30-min habit"]
            },
            {
                "id": "pace",
                "question": "What pace fits your current life load?",
                "options": ["Gentle & steady", "Moderate & balanced", "Aggressive sprint"]
            }
        ]
    }

def plan_goal_service(goal_text: str, category: str, clarifications: dict, user_context: dict, constraints: dict) -> dict:
    client = get_gemini_client()
    if client:
        try:
            prompt = f"""You are LifeHub's Master Life Operating System AI.
The user wants to achieve: "{goal_text}" in category "{category or 'general'}".
Clarifications: {json.dumps(clarifications or {})}
User Context: {json.dumps(user_context or {})}
Constraints: {json.dumps(constraints or {})}

Generate a COMPLETE, REALISTIC, STRUCTURED LifeHub plan.
Return STRICT JSON:
{{
  "planTitle": "Clear, motivating plan title",
  "category": "{category or 'finance'}",
  "goal": {{
    "title": "Specific Goal Title",
    "targetValue": "target",
    "deadline": "YYYY-MM-DD",
    "description": "Concise summary"
  }},
  "weeklySummary": "Headline weekly rule",
  "schedulePlan": [
    {{ "day": "Monday", "action": "Action description", "time": "Morning" }}
  ],
  "milestones": [
    {{ "title": "Milestone 1", "targetDate": "YYYY-MM-DD" }}
  ],
  "tasksToCreate": [
    {{ "title": "Action task 1", "priority": "high", "dueDate": "Tomorrow" }}
  ],
  "habitsToCreate": [
    {{ "title": "Habit 1", "frequency": "daily" }}
  ],
  "budgetAdjustment": null,
  "calendarEventsToSchedule": [],
  "whyThisWorks": "Explanation.",
  "safetyNotice": ""
}}"""
            response = client.models.generate_content(
                model="gemini-3.7-flash",
                contents=prompt,
                config={"response_mime_type": "application/json"}
            )
            return json.loads(response.text)
        except Exception as e:
            print(f"Plan goal error: {e}")

    return {
        "planTitle": f"Action Plan: {goal_text}",
        "category": category or "general",
        "goal": {
            "title": goal_text,
            "targetValue": "Milestone Target",
            "deadline": "2026-12-31",
            "description": "Structured goal progression"
        },
        "weeklySummary": "Focus on 3 key milestone action blocks per week",
        "schedulePlan": [
            { "day": "Monday", "action": f"Kickoff sprint for {goal_text}", "time": "Morning" },
            { "day": "Thursday", "action": "Mid-week progress evaluation", "time": "Evening" },
            { "day": "Sunday", "action": "Weekly LifeHub review & reflection", "time": "Evening" }
        ],
        "milestones": [
            { "title": "Phase 1: Setup & Foundations", "targetDate": "2026-09-30" },
            { "title": "Phase 2: Core Execution Sprint", "targetDate": "2026-11-15" },
            { "title": "Phase 3: Final Goal Mastery", "targetDate": "2026-12-31" }
        ],
        "tasksToCreate": [
            { "title": f"Initial research and setup for {goal_text}", "priority": "high", "dueDate": "Tomorrow" },
            { "title": "Block focus session on calendar", "priority": "medium", "dueDate": "This Week" }
        ],
        "habitsToCreate": [
            { "title": f"Daily 20m progress on {goal_text}", "frequency": "daily" }
        ],
        "budgetAdjustment": None,
        "calendarEventsToSchedule": [],
        "whyThisWorks": "Balanced pacing that integrates directly into your daily schedule."
    }
