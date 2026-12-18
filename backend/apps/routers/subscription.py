from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from datetime import datetime, timedelta
from database import get_db
from apps.models import Subscription, UserSubscription
from apps.dependencies import get_current_user

router = APIRouter(prefix="/subscriptions", tags=["Subscriptions"])


# 📋 GET ALL PLANS
@router.get("/")
def get_plans(db: Session = Depends(get_db)):
    return db.query(Subscription).all()


# 👤 GET CURRENT USER PLAN
@router.get("/my")
def my_plan(db: Session = Depends(get_db), user=Depends(get_current_user)):
    sub = db.query(UserSubscription).filter(
        UserSubscription.user_id == user.id
    ).order_by(UserSubscription.id.desc()).first()

    return sub


# 🔼 UPGRADE PLAN
@router.post("/upgrade/{plan_id}")
def upgrade_plan(plan_id: int, db: Session = Depends(get_db), user=Depends(get_current_user)):
    plan = db.query(Subscription).filter(Subscription.id == plan_id).first()

    end_date = datetime.utcnow() + timedelta(days=plan.duration)

    new_sub = UserSubscription(
        user_id=user.id,
        subscription_id=plan_id,
        end_date=end_date
    )

    db.add(new_sub)
    db.commit()
    db.refresh(new_sub)

    return {"message": "Subscription activated ✅"}

# ➕ CREATE PLAN (for Postman / admin)
@router.post("/")
def create_plan(data: dict, db: Session = Depends(get_db)):
    plan = Subscription(
        name=data["name"],
        price=data["price"],
        duration=data["duration"],
        features=data["features"]
    )

    db.add(plan)
    db.commit()
    db.refresh(plan)

    return plan