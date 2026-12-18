from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from datetime import datetime, date
from database import get_db
from apps import models
from apps.schemas import MealCreate

from apps.dependencies import get_current_user

router = APIRouter(prefix="/meals", tags=["Meals"])


# ➕ Add Meal
@router.post("/")
def add_meal(meal: MealCreate, db: Session = Depends(get_db), user=Depends(get_current_user)):
    new_meal = models.Meal(
        user_id=user.id,
        meal_type=meal.meal_type,
        food_name=meal.food_name,
        calories=meal.calories,
        protein=meal.protein,
        carbs=meal.carbs,
        fats=meal.fats,
    )
    db.add(new_meal)
    db.commit()
    db.refresh(new_meal)
    return new_meal


# 📅 Get Today Meals
@router.get("/today")
def get_today_meals(db: Session = Depends(get_db), user=Depends(get_current_user)):
    today = date.today()
    meals = db.query(models.Meal).filter(
        models.Meal.user_id == user.id,
        models.Meal.created_at >= today
    ).all()
    return meals


# 📊 Summary
@router.get("/summary")
def get_summary(db: Session = Depends(get_db), user=Depends(get_current_user)):
    today = date.today()

    meals = db.query(models.Meal).filter(
        models.Meal.user_id == user.id,
        models.Meal.created_at >= today
    ).all()

    total = {
        "calories": sum(m.calories for m in meals),
        "protein": sum(m.protein for m in meals),
        "carbs": sum(m.carbs for m in meals),
        "fats": sum(m.fats for m in meals),
    }

    return total