from database import SessionLocal
from apps.models import Exercise   # ✅ correct import

db = SessionLocal()

existing = db.query(Exercise).first()

if not existing:
    exercises = [
        Exercise(name="Running", category="Cardio", description="Outdoor running", duration=30),
        Exercise(name="Sprint Run", category="Cardio", description="High intensity running", duration=15),
        Exercise(name="Push Ups", category="Strength", description="Upper body workout", duration=15),
        Exercise(name="Squats", category="Strength", description="Leg workout", duration=20),
        Exercise(name="Yoga Stretch", category="Yoga", description="Flexibility exercise", duration=20),
    ]

    db.add_all(exercises)
    db.commit()
    print("✅ Exercises added successfully!")
else:
    print("⚠️ Data already exists")

db.close()