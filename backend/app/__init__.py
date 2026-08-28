import os
from flask import Flask, jsonify
from backend.app.extensions import db, cors, migrate
from backend.app.api.auth import auth_bp
from backend.app.api.dashboard_api import dashboard_bp
from backend.app.api.health import health_bp
from backend.app.api.finance import finance_bp
from backend.app.api.ai import ai_bp
from backend.app.routes.api import routes_bp

def create_app(config_class=None):
    app = Flask(__name__, instance_relative_config=True)

    # Load configuration
    app.config.from_mapping(
        SECRET_KEY=os.environ.get('SECRET_KEY', 'lifehub_dev_secret_key'),
        SQLALCHEMY_DATABASE_URI=os.environ.get(
            'DATABASE_URL',
            f"sqlite:///{os.path.join(app.instance_path, 'lifehub.db')}"
        ),
        SQLALCHEMY_TRACK_MODIFICATIONS=False,
    )

    # Ensure instance folder exists
    os.makedirs(app.instance_path, exist_ok=True)

    # Initialize extensions
    db.init_app(app)
    cors.init_app(app, resources={r"/api/*": {"origins": "*"}})
    migrate.init_app(app, db)

    # Register Blueprints
    app.register_blueprint(auth_bp, url_prefix='/api/auth')
    app.register_blueprint(dashboard_bp, url_prefix='/api/dashboard')
    app.register_blueprint(health_bp, url_prefix='/api/health')
    app.register_blueprint(finance_bp, url_prefix='/api/finance')
    app.register_blueprint(ai_bp, url_prefix='/api/ai')
    app.register_blueprint(routes_bp, url_prefix='/api')

    @app.route('/api/status', methods=['GET'])
    def status():
        return jsonify({
            'status': 'healthy',
            'app': 'LifeHub 2.0 Backend',
            'version': '2.0.0'
        })

    with app.app_context():
        db.create_all()

    return app
