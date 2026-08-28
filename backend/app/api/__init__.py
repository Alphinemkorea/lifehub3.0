from app.api.auth import auth_bp
from app.api.dashboard_api import dashboard_bp
from app.api.health import health_bp
from app.api.finance import finance_bp
from app.api.ai import ai_bp

__all__ = ['auth_bp', 'dashboard_bp', 'health_bp', 'finance_bp', 'ai_bp']
