from flask import Blueprint, request, jsonify
from backend.services.gemini_service import (
    generate_ai_chat,
    generate_proactive_insights,
    clarify_goal_service,
    plan_goal_service,
    get_gemini_client
)

ai_bp = Blueprint('ai', __name__)

@ai_bp.route('/chat', methods=['POST'])
def ai_chat():
    data = request.get_json() or {}
    message = data.get('message', '')
    context_summary = data.get('contextSummary', '')
    reply = generate_ai_chat(message=message, context_summary=context_summary)
    return jsonify({'reply': reply})

@ai_bp.route('/generate-insights', methods=['POST'])
def ai_insights():
    data = request.get_json() or {}
    context_data = data.get('contextData', {})
    suggestions = generate_proactive_insights(context_data=context_data)
    return jsonify({'suggestions': suggestions})

@ai_bp.route('/clarify-goal', methods=['POST'])
def clarify_goal():
    data = request.get_json() or {}
    goal_text = data.get('goalText', '')
    category = data.get('category', 'general')
    user_context = data.get('userContext', {})
    result = clarify_goal_service(goal_text, category, user_context)
    return jsonify(result)

@ai_bp.route('/plan-goal', methods=['POST'])
def plan_goal():
    data = request.get_json() or {}
    goal_text = data.get('goalText', '')
    category = data.get('category', 'general')
    clarifications = data.get('clarifications', {})
    user_context = data.get('userContext', {})
    constraints = data.get('constraints', {})
    plan = plan_goal_service(goal_text, category, clarifications, user_context, constraints)
    return jsonify({'status': 'ok', 'plan': plan})

@ai_bp.route('/modify-plan', methods=['POST'])
def modify_plan():
    data = request.get_json() or {}
    current_plan = data.get('currentPlan', {})
    user_feedback = data.get('userFeedback', '')
    return jsonify({
        'status': 'ok',
        'plan': current_plan,
        'message': f'Plan updated for: {user_feedback}'
    })

@ai_bp.route('/import-plan', methods=['POST'])
def import_plan():
    data = request.get_json() or {}
    raw_text = data.get('rawText', '')
    return jsonify({
        'status': 'ok',
        'plan': {
            'planTitle': f'Imported Plan: {raw_text[:40]}',
            'category': 'goals',
            'weeklySummary': 'Imported schedule plan',
            'schedulePlan': [],
            'milestones': [],
            'tasksToCreate': [],
            'habitsToCreate': []
        }
    })
