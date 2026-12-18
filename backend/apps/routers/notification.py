from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from apps import schemas
from database import get_db
from apps import models
from apps.dependencies import get_current_user
from datetime import datetime

router = APIRouter(prefix="/notifications", tags=["Notifications"])


# 📥 GET NOTIFICATIONS
@router.get("/")
def get_notifications(
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user)
):
    return db.query(models.Notification).filter(
        models.Notification.user_id == current_user.id
    ).order_by(models.Notification.created_at.desc()).all()


# ✅ MARK AS READ
@router.put("/{id}")
def mark_read(
    id: int,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user)
):
    notif = db.query(models.Notification).filter(
        models.Notification.id == id,
        models.Notification.user_id == current_user.id
    ).first()

    notif.is_read = True
    db.commit()

    return {"message": "Marked as read"}


# 🔔 CREATE (used internally)
def create_notification(db, user_id, title, message):
    notif = models.Notification(
        user_id=user_id,
        title=title,
        message=message,
        created_at=datetime.utcnow()
    )
    db.add(notif)
    db.commit()
    
@router.post("/")
def create_notification(
    data: schemas.NotificationCreate,
    db: Session = Depends(get_db),
    user=Depends(get_current_user)
):
    new_notification = models.Notification(
        user_id=user.id,
        message=data.message
    )

    db.add(new_notification)
    db.commit()
    db.refresh(new_notification)

    return new_notification