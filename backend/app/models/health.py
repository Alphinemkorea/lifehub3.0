from backend.app.extensions import db
from datetime import datetime

class HealthMetric(db.Model):
    __tablename__ = 'health_metrics'

    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer, db.ForeignKey('users.id'), nullable=True)
    date = db.Column(db.String(20), nullable=False)
    water_intake = db.Column(db.Float, default=0.0)
    sleep_hours = db.Column(db.Float, default=0.0)
    weight = db.Column(db.Float, nullable=True)
    workout_done = db.Column(db.Boolean, default=False)
    mood = db.Column(db.String(50), nullable=True)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)

    def to_dict(self):
        return {
            'id': self.id,
            'date': self.date,
            'waterIntake': self.water_intake,
            'sleepHours': self.sleep_hours,
            'weight': self.weight,
            'workoutDone': self.workout_done,
            'mood': self.mood
        }
