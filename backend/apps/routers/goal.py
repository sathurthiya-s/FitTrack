from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from apps.routers.notification import create_notification
from database import get_db
from apps import models, schemas
from apps.dependencies import get_current_user

router = APIRouter(prefix="/goals", tags=["Goals"])


# ➕ CREATE GOAL
@router.post("/")
def create_goal(
    goal: schemas.GoalCreate,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user)
):
    new_goal = models.Goal(
        user_id=current_user.id,
        goal_type=goal.goal_type,
        target_value=goal.target_value,
        deadline=goal.deadline
    )

    db.add(new_goal)
    db.commit()
    db.refresh(new_goal)

    return new_goal


# 📄 GET GOALS
@router.get("/")
def get_goals(
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user)
):
    return db.query(models.Goal).filter(
        models.Goal.user_id == current_user.id
    ).all()


# 🔄 UPDATE PROGRESS
@router.put("/{id}")
def update_goal(
    id: int,
    data: schemas.GoalUpdate,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user)
):
    goal = db.query(models.Goal).filter(
        models.Goal.id == id,
        models.Goal.user_id == current_user.id
    ).first()

    if not goal:
        raise HTTPException(status_code=404, detail="Goal not found")

    # ✅ update value
    goal.current_value = data.current_value
    db.commit()
    db.refresh(goal)

    # ✅ TRIGGER NOTIFICATION (correct place)
    if goal.current_value >= goal.target_value:
        create_notification(
            db,
            current_user.id,
            "Goal Achieved 🎉",
            f"{goal.goal_type} goal completed!"
        )

    return goal


# ❌ DELETE
@router.delete("/{id}")
def delete_goal(
    id: int,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user)
):
    goal = db.query(models.Goal).filter(
        models.Goal.id == id,
        models.Goal.user_id == current_user.id
    ).first()

    if not goal:
        raise HTTPException(status_code=404, detail="Goal not found")

    db.delete(goal)
    db.commit()

    return {"message": "Deleted"}