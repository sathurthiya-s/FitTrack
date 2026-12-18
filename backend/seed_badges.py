from database import SessionLocal
from apps import models

db = SessionLocal()

badges = [
    {"name": "First Workout", "description": "Complete your first workout", "icon": "🏋️"},
    {"name": "Next Workout", "description": "Complete your next workout", "icon": "🏋️"},
    {"name": "3-Day Streak", "description": "Workout 3 days in a row", "icon": "🔥"},
    {"name": "7-Day Streak", "description": "Workout 7 days in a row", "icon": "🔥"},
    {"name": "30-Day Streak", "description": "Workout 30 days in a row", "icon": "🏅"},
]

for badge in badges:
    exists = db.query(models.Badge).filter(models.Badge.name == badge["name"]).first()
    if not exists:
        new_badge = models.Badge(**badge)
        db.add(new_badge)

db.commit()
db.close()

print("✅ Badges inserted successfully")