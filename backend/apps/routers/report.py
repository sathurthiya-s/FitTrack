from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from datetime import date, timedelta
from database import get_db
from apps import models
from apps.dependencies import get_current_user

router = APIRouter(prefix="/reports", tags=["Reports"])


# 📅 WEEKLY REPORT
@router.get("/weekly")
def weekly_report(
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user)
):
    today = date.today()
    last_week = today - timedelta(days=7)

    workouts = db.query(models.Workout).filter(
        models.Workout.user_id == current_user.id,
        models.Workout.workout_date >= last_week
    ).all()

    total_workouts = len(workouts)
    total_calories = sum(w.calories_burned for w in workouts)

    return {
        "total_workouts": total_workouts,
        "total_calories": total_calories
    }


# 📆 MONTHLY REPORT
@router.get("/monthly")
def monthly_report(
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user)
):
    today = date.today()
    last_month = today - timedelta(days=30)

    workouts = db.query(models.Workout).filter(
        models.Workout.user_id == current_user.id,
        models.Workout.workout_date >= last_month
    ).all()

    total_workouts = len(workouts)
    total_calories = sum(w.calories_burned for w in workouts)

    return {
        "total_workouts": total_workouts,
        "total_calories": total_calories
    }


# 📊 CALORIES TREND (for chart)
@router.get("/calories")
def calories_trend(
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user)
):
    workouts = db.query(models.Workout).filter(
        models.Workout.user_id == current_user.id
    ).all()

    data = {}
    for w in workouts:
        key = str(w.workout_date)
        data[key] = data.get(key, 0) + (w.calories_burned or 0)

    return data