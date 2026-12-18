from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from datetime import date, datetime, timedelta

from database import get_db
from apps import models
from apps.dependencies import get_current_user

router = APIRouter(prefix="/dashboard", tags=["Dashboard"])


# -------------------------
# 📊 DAILY SUMMARY
# -------------------------
@router.get("/daily")
def daily_summary(db: Session = Depends(get_db), user=Depends(get_current_user)):
    today = date.today()

    workouts = db.query(models.Workout).filter(
        models.Workout.user_id == user.id
    ).all()

    today_workouts = []

    for w in workouts:
        workout_date = (
            datetime.strptime(w.workout_date, "%Y-%m-%d").date()
            if isinstance(w.workout_date, str)
            else w.workout_date
        )

        if workout_date == today:
            today_workouts.append(w)

    return {
        "total_workouts": len(today_workouts),
        "calories": sum(w.calories_burned or 0 for w in today_workouts),
        "duration": sum(w.duration or 0 for w in today_workouts)
    }


# -------------------------
# 📅 UPCOMING WORKOUTS
# -------------------------
@router.get("/upcoming")
def upcoming_workouts(db: Session = Depends(get_db), user=Depends(get_current_user)):
    today = date.today()

    workouts = db.query(models.Workout).filter(
        models.Workout.user_id == user.id
    ).all()

    upcoming = []

    for w in workouts:
        workout_date = (
            datetime.strptime(w.workout_date, "%Y-%m-%d").date()
            if isinstance(w.workout_date, str)
            else w.workout_date
        )

        if workout_date > today:
            upcoming.append(w)

    return upcoming