from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from apps.models import Appointment, Doctor
from database import get_db
from apps import models


router = APIRouter()

# 👨‍⚕️ GET DOCTORS
@router.get("/doctors")
def get_doctors(db: Session = Depends(get_db)):
    return db.query(Doctor).all()

# 📅 BOOK APPOINTMENT
@router.post("/appointments")
def book_appointment(data: dict, db: Session = Depends(get_db)):
    appointment = Appointment(**data)
    db.add(appointment)
    db.commit()
    db.refresh(appointment)
    return appointment

# 📜 GET APPOINTMENTS
@router.get("/appointments/{user_id}")
def get_appointments(user_id: int, db: Session = Depends(get_db)):
    return db.query(Appointment).filter(Appointment.user_id == user_id).all()

# ➕ ADD NEW DOCTOR
@router.post("/doctors")
def create_doctor(data: dict, db: Session = Depends(get_db)):
    doctor = Doctor(**data)
    db.add(doctor)
    db.commit()
    db.refresh(doctor)
    return doctor