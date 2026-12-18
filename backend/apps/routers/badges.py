from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from database import get_db
from apps import models
from apps.dependencies import get_current_user

router = APIRouter(prefix="/badges", tags=["Badges"])

@router.get("/my")
def get_user_badges(db: Session = Depends(get_db), user=Depends(get_current_user)):
    user_badges = db.query(models.UserBadge).filter(
        models.UserBadge.user_id == user.id
    ).all()

    return [
        {
            "name": ub.badge.name,
            "description": ub.badge.description,
            "icon": ub.badge.icon,
            "earned_at": ub.earned_at
        }
        for ub in user_badges
    ]
    
@router.post("/test-insert")
def test_insert(db: Session = Depends(get_db), user=Depends(get_current_user)):
    new_badge = models.UserBadge(
        user_id=user.id,
        badge_id=1   # First Workout badge
    )
    db.add(new_badge)
    db.commit()

    return {"message": "Inserted manually"}