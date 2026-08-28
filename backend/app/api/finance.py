from flask import Blueprint, request, jsonify

finance_bp = Blueprint('finance', __name__)

@finance_bp.route('/summary', methods=['GET'])
def get_finance_summary():
    return jsonify({
        'totalBalance': 12450.00,
        'monthlySpending': 1850.00,
        'monthlySavings': 650.00,
        'currency': 'USD'
    })

@finance_bp.route('/transactions', methods=['GET', 'POST'])
def manage_transactions():
    if request.method == 'POST':
        data = request.get_json() or {}
        return jsonify({'status': 'created', 'transaction': data}), 201
    
    return jsonify({
        'transactions': [
            {'id': 1, 'title': 'Grocery Market', 'amount': 65.40, 'type': 'expense', 'category': 'Groceries', 'date': '2026-08-27'},
            {'id': 2, 'title': 'Project Freelance Stipend', 'amount': 850.00, 'type': 'income', 'category': 'Income', 'date': '2026-08-25'}
        ]
    })
