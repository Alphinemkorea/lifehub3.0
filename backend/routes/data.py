from flask import Blueprint, request, jsonify

data_bp = Blueprint('data', __name__)

@data_bp.route('/export', methods=['GET'])
def export_data():
    return jsonify({
        'status': 'success',
        'message': 'LifeHub snapshot ready for export'
    })

@data_bp.route('/import', methods=['POST'])
def import_data():
    payload = request.get_json() or {}
    return jsonify({
        'status': 'success',
        'imported_records': len(payload.keys())
    })
