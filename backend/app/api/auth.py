from flask import Blueprint, request, jsonify

auth_bp = Blueprint('auth', __name__)

@auth_bp.route('/login', methods=['POST'])
def login():
    data = request.get_json() or {}
    email = data.get('email', '')
    return jsonify({
        'status': 'success',
        'token': 'demo_jwt_token_lifehub',
        'user': {
            'id': 1,
            'email': email or 'user@lifehub.local',
            'username': 'LifeHub Explorer'
        }
    })

@auth_bp.route('/register', methods=['POST'])
def register():
    data = request.get_json() or {}
    email = data.get('email', '')
    username = data.get('username', 'User')
    return jsonify({
        'status': 'success',
        'token': 'demo_jwt_token_lifehub',
        'user': {
            'id': 1,
            'email': email,
            'username': username
        }
    })

@auth_bp.route('/me', methods=['GET'])
def get_current_user():
    return jsonify({
        'user': {
            'id': 1,
            'email': 'user@lifehub.local',
            'username': 'LifeHub Explorer'
        }
    })
