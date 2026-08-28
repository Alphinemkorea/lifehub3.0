import os
from config import config_by_name

env = os.getenv('FLASK_ENV', 'development')
config_class = config_by_name.get(env, config_by_name['default'])

def main():
    print(f"Starting LifeHub 2.0 Backend on http://{config_class.HOST}:{config_class.PORT}")
    try:
        from backend import create_app
        app = create_app(config_class)
        app.run(host=config_class.HOST, port=config_class.PORT, debug=config_class.DEBUG)
    except ImportError as e:
        print(f"[LifeHub] Note: Running in standalone or Node environment: {e}")
        print("[LifeHub] To run the Python server locally:")
        print("  1. python -m venv venv")
        print("  2. source venv/bin/activate (or venv\\Scripts\\activate on Windows)")
        print("  3. pip install -r requirements.txt")
        print("  4. python run.py")

if __name__ == '__main__':
    main()
