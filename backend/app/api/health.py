from flask import Blueprint, request, jsonify

health_bp = Blueprint('health', __name__)

@health_bp.route('/metrics', methods=['GET', 'POST'])
def health_metrics():
    if request.method == 'POST':
        data = request.get_json() or {}
        return jsonify({'status': 'saved', 'data': data})
    
    return jsonify({
        'status': 'ok',
        'metrics': {
            'waterIntake': 2.4,
            'sleepHours': 7.5,
            'workoutCompleted': True,
            'weeklyStreak': 5
        }
    })
