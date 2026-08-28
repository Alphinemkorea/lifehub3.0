from flask import Flask
from flask_cors import CORS
import os

def create_app(config_class=None):
    """Application factory for LifeHub 2.0 Backend."""
    app = Flask(__name__)
    
    if config_class:
        app.config.from_object(config_class)
        
    CORS(app, resources={r"/api/*": {"origins": "*"}})

    # Register API Blueprints
    from backend.routes.health import health_bp
    from backend.routes.ai import ai_bp
    from backend.routes.data import data_bp

    app.register_blueprint(health_bp, url_prefix='/api')
    app.register_blueprint(ai_bp, url_prefix='/api/ai')
    app.register_blueprint(data_bp, url_prefix='/api/data')

    return app
