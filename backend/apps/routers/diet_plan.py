from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from database import get_db
from apps import models

router = APIRouter(
    prefix="/diet-plans",
    tags=["Diet Plans"]
)

# ✅ CREATE PLAN
@router.post("/")
def create_plan(plan: dict, db: Session = Depends(get_db)):
    new_plan = models.DietPlan(
        title=plan["title"],
        description=plan["description"],
        goal_type=plan["goal_type"],
        daily_calories=plan["daily_calories"],
        duration=plan["duration"]
    )

    db.add(new_plan)
    db.commit()
    db.refresh(new_plan)

    return new_plan


# ✅ GET ALL PLANS
@router.get("/")
def get_all_plans(db: Session = Depends(get_db)):
    return db.query(models.DietPlan).all()


# ✅ GET SINGLE PLAN
@router.get("/{plan_id}")
def get_plan(plan_id: int, db: Session = Depends(get_db)):
    plan = db.query(models.DietPlan).filter(models.DietPlan.id == plan_id).first()

    if not plan:
        raise HTTPException(status_code=404, detail="Plan not found")

    return plan


# ✏️ UPDATE PLAN
@router.put("/{plan_id}")
def update_plan(plan_id: int, data: dict, db: Session = Depends(get_db)):
    plan = db.query(models.DietPlan).filter(models.DietPlan.id == plan_id).first()

    if not plan:
        raise HTTPException(status_code=404, detail="Plan not found")

    plan.title = data.get("title", plan.title)
    plan.description = data.get("description", plan.description)
    plan.goal_type = data.get("goal_type", plan.goal_type)
    plan.daily_calories = data.get("daily_calories", plan.daily_calories)
    plan.duration = data.get("duration", plan.duration)

    db.commit()
    db.refresh(plan)

    return {"message": "Plan updated successfully ✅", "data": plan}


# 🗑️ DELETE PLAN
@router.delete("/{plan_id}")
def delete_plan(plan_id: int, db: Session = Depends(get_db)):
    plan = db.query(models.DietPlan).filter(models.DietPlan.id == plan_id).first()

    if not plan:
        raise HTTPException(status_code=404, detail="Plan not found")

    db.delete(plan)
    db.commit()

    return {"message": "Plan deleted successfully ❌"}


# ✅ ASSIGN PLAN (DEMO)
@router.post("/assign/{plan_id}")
def assign_plan(plan_id: int, db: Session = Depends(get_db)):
    plan = db.query(models.DietPlan).filter(models.DietPlan.id == plan_id).first()

    if not plan:
        raise HTTPException(status_code=404, detail="Plan not found")

    # 🔥 You can later link this to user table
    return {
        "message": f"Diet plan {plan_id} assigned successfully ✅",
        "plan": plan.title
    }