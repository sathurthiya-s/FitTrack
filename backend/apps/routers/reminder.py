from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from database import get_db
from apps import models, schemas
from apps.dependencies import get_current_user

router = APIRouter(prefix="/reminders", tags=["Reminders"])


# ➕ CREATE REMINDER
@router.post("/")
def create_reminder(
    data: schemas.ReminderCreate,
    db: Session = Depends(get_db),
    user=Depends(get_current_user)
):
    reminder = models.Reminder(
        user_id=user.id,
        type=data.type,
        message=data.message,
        time=data.time
    )
    db.add(reminder)
    db.commit()
    db.refresh(reminder)
    return reminder


# 📥 GET REMINDERS
@router.get("/")
def get_reminders(
    db: Session = Depends(get_db),
    user=Depends(get_current_user)
):
    return db.query(models.Reminder).filter(
        models.Reminder.user_id == user.id
    ).all()