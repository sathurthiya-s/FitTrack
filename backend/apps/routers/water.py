from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from datetime import date

from database import get_db
from apps.models import WaterTracking
from apps.schemas import WaterCreate
from apps.dependencies import get_current_user

router = APIRouter(prefix="/water", tags=["Water"])


# ➕ Add water
@router.post("/")
def add_water(data: WaterCreate, db: Session = Depends(get_db), user=Depends(get_current_user)):
    entry = WaterTracking(
        user_id=user.id,
        quantity=data.quantity
    )
    db.add(entry)
    db.commit()
    db.refresh(entry)
    return entry


# 📊 Get today water
@router.get("/today")
def get_today_water(db: Session = Depends(get_db), user=Depends(get_current_user)):
    today = date.today()

    entries = db.query(WaterTracking).filter(
        WaterTracking.user_id == user.id,
        WaterTracking.date == today
    ).all()

    total = sum(e.quantity for e in entries)

    return {
        "total_ml": total,
        "total_liters": round(total / 1000, 2)
    }