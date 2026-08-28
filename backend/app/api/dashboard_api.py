from flask import Blueprint, jsonify

dashboard_bp = Blueprint('dashboard', __name__)

@dashboard_bp.route('/summary', methods=['GET'])
def get_dashboard_summary():
    return jsonify({
        'status': 'ok',
        'lifeScore': 86,
        'activeHabits': 6,
        'weeklyBudgetRemaining': 450,
        'upcomingDeadlines': 3,
        'syncStatus': 'connected'
    })
