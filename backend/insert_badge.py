from database import SessionLocal
from apps import models

db = SessionLocal()

new_badge = models.UserBadge(
    user_id=2,
    badge_id=1
)

db.add(new_badge)
db.commit()

print("✅ Inserted successfully")