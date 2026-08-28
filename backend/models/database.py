from datetime import datetime

class LifeHubSchema:
    """
    LifeHub 2.0 Data Entities & Schemas
    Covers Finance, Education, Health, Social, and Goals
    """
    DOMAINS = ["finance", "education", "health", "social", "goals", "weekly_review"]

    @staticmethod
    def get_default_collections():
        return {
            "transactions": [],
            "savingsGoals": [],
            "courses": [],
            "sideQuests": [],
            "jobApplications": [],
            "healthMetrics": [],
            "workouts": [],
            "journalEntries": [],
            "friends": [],
            "lifeChapters": [],
            "goals": [],
            "habits": [],
            "tasks": [],
            "events": [],
            "weeklyReviews": []
        }
