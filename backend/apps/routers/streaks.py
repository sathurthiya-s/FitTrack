from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from datetime import date, timedelta
from database import get_db
from apps import models
from apps.dependencies import get_current_user


router = APIRouter(prefix="/streaks", tags=["Streaks"])

@router.get("/my")
def get_my_streak(db: Session = Depends(get_db), user=Depends(get_current_user)):
    streak = db.query(models.Streak).filter(models.Streak.user_id == user.id).first()
    return {
        "current_streak": streak.current_streak if streak else 0,
        "longest_streak": streak.longest_streak if streak else 0,
        "last_workout_date": streak.last_workout_date if streak else None,
    }