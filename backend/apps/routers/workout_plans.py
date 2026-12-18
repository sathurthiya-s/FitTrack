from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from apps.dependencies import get_current_user
from apps import models, schemas
from database import get_db
from typing import List

router = APIRouter(prefix="/workout-plans", tags=["Workout Plans"])

# ✅ Create a new workout plan
@router.post("/", response_model=schemas.WorkoutPlanOut)
def create_plan(
    plan: schemas.WorkoutPlanCreate,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user),
):
    new_plan = models.WorkoutPlan(
        user_id=current_user.id,
        title=plan.title,
        description=plan.description,
        scheduled_date=plan.scheduled_date
    )
    db.add(new_plan)
    db.commit()
    db.refresh(new_plan)
    return new_plan

# ✅ Get all plans for the logged-in user
@router.get("/", response_model=List[schemas.WorkoutPlanOut])
def get_plans(
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user),
):
    plans = db.query(models.WorkoutPlan).filter(models.WorkoutPlan.user_id == current_user.id).all()
    return plans

# ✅ Update a plan
@router.put("/{plan_id}", response_model=schemas.WorkoutPlanOut)
def update_plan(
    plan_id: int,
    data: schemas.WorkoutPlanUpdate,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user),
):
    plan = db.query(models.WorkoutPlan).filter(
        models.WorkoutPlan.id == plan_id,
        models.WorkoutPlan.user_id == current_user.id
    ).first()
    if not plan:
        raise HTTPException(status_code=404, detail="Plan not found")
    plan.title = data.title
    plan.description = data.description
    plan.scheduled_date = data.scheduled_date
    db.commit()
    db.refresh(plan)
    return plan

# ✅ Delete a plan
@router.delete("/{plan_id}")
def delete_plan(
    plan_id: int,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user),
):
    plan = db.query(models.WorkoutPlan).filter(
        models.WorkoutPlan.id == plan_id,
        models.WorkoutPlan.user_id == current_user.id
    ).first()
    if not plan:
        raise HTTPException(status_code=404, detail="Plan not found")
    db.delete(plan)
    db.commit()
    return {"message": "Plan deleted"}