from flask import Blueprint, jsonify

routes_bp = Blueprint('routes', __name__)

@routes_bp.route('/ping', methods=['GET'])
def ping():
    return jsonify({'status': 'online', 'service': 'LifeHub API'})
