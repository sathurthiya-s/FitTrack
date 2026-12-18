from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from datetime import datetime
from database import get_db
from apps.models import Nutritionist, Consultation
from apps.dependencies import get_current_user

router = APIRouter(prefix="/nutritionists", tags=["Nutritionists"])


# 📋 GET ALL NUTRITIONISTS
@router.get("/")
def get_all(db: Session = Depends(get_db)):
    return db.query(Nutritionist).all()


# ➕ ADD NUTRITIONIST (for testing)
@router.post("/")
def add_nutritionist(data: dict, db: Session = Depends(get_db)):
    n = Nutritionist(
        name=data["name"],
        specialization=data["specialization"],
        experience=data["experience"],
        contact_info=data["contact_info"]
    )
    db.add(n)
    db.commit()
    db.refresh(n)
    return n


# 📅 BOOK CONSULTATION
@router.post("/book/{nutritionist_id}")
def book(nutritionist_id: int, data: dict, db: Session = Depends(get_db), user=Depends(get_current_user)):
    consultation = Consultation(
        user_id=user.id,
        nutritionist_id=nutritionist_id,
        scheduled_time=datetime.fromisoformat(data["scheduled_time"])
    )

    db.add(consultation)
    db.commit()
    db.refresh(consultation)

    return {"message": "Consultation booked ✅"}


# 📜 GET HISTORY
@router.get("/history")
def history(db: Session = Depends(get_db), user=Depends(get_current_user)):
    return db.query(Consultation).filter(
        Consultation.user_id == user.id
    ).all()