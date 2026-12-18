from datetime import datetime

from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from apps.routers.workout import update_streak
from apps.utils.badges import check_achievements
from database import SessionLocal
from apps import models

router = APIRouter(prefix="/exercises", tags=["Exercises"])


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


# ✅ Get all exercises
@router.get("/")
def get_exercises(db: Session = Depends(get_db)):
    return db.query(models.Exercise).all()


# ✅ Search exercises (FIXED)
@router.get("/search")
def search_exercises(query: str, db: Session = Depends(get_db)):
    return db.query(models.Exercise).filter(
        models.Exercise.name.ilike(f"%{query}%")
    ).all()


# ✅ Add to workout (FIXED)
from apps.dependencies import get_current_user

@router.post("/add-to-workout/{exercise_id}")
def add_to_workout(
    exercise_id: int,
    db: Session = Depends(get_db),
    user = Depends(get_current_user)   # ✅ ADD THIS
):
    
    exercise = db.query(models.Exercise).filter(
        models.Exercise.id == exercise_id
    ).first()

    if not exercise:
        raise HTTPException(status_code=404, detail="Exercise not found")

    new_workout = models.Workout(
        workout_name=exercise.name,
        category=exercise.category,
        duration=exercise.duration,
        calories_burned=0,
        workout_date=datetime.now().date(),
        user_id=user.id   # ✅ VERY IMPORTANT
    )

    db.add(new_workout)
    db.commit()
    update_streak(user, db)
    check_achievements(db, user)

    return {
        "message": f"{exercise.name} added to workouts!"
    }