from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from datetime import date
from database import get_db
from apps import models
from apps.dependencies import get_current_user

router = APIRouter(prefix="/progress", tags=["Progress"])

@router.get("/today")
def get_today_progress(
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user)
):
    today = date.today()

    workouts = db.query(models.Workout).filter(
        models.Workout.user_id == current_user.id,
        models.Workout.workout_date == today
    ).all()

    total_workouts = len(workouts)
    total_calories = sum(w.calories_burned for w in workouts)

    return {
        "date": today,
        "total_workouts": total_workouts,
        "total_calories": total_calories
    }