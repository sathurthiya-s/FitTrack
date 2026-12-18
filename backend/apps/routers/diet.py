from fastapi import APIRouter
from pydantic import BaseModel
from typing import List

router = APIRouter()

class DietRequest(BaseModel):
    goal: str  # "weight_loss", "muscle_gain", "maintenance"
    calories: int
    activity_level: str  # "low", "moderate", "high"

class DietPlan(BaseModel):
    meal: str
    items: List[str]

# Basic AI logic for diet recommendation
def generate_diet(goal: str, calories: int, activity_level: str) -> List[DietPlan]:
    # Dummy logic: In real scenario, replace with ML/AI
    if goal == "weight_loss":
        return [
            DietPlan(meal="Breakfast", items=["Oatmeal", "Boiled eggs", "Green tea"]),
            DietPlan(meal="Lunch", items=["Grilled chicken", "Quinoa salad", "Vegetables"]),
            DietPlan(meal="Dinner", items=["Steamed fish", "Steamed veggies", "Brown rice"]),
        ]
    elif goal == "muscle_gain":
        return [
            DietPlan(meal="Breakfast", items=["Egg whites", "Banana", "Milkshake"]),
            DietPlan(meal="Lunch", items=["Chicken breast", "Rice", "Broccoli"]),
            DietPlan(meal="Dinner", items=["Salmon", "Sweet potatoes", "Green salad"]),
        ]
    else:  # maintenance
        return [
            DietPlan(meal="Breakfast", items=["Whole grain toast", "Avocado", "Coffee"]),
            DietPlan(meal="Lunch", items=["Grilled fish", "Brown rice", "Veggies"]),
            DietPlan(meal="Dinner", items=["Chicken salad", "Quinoa", "Mixed fruits"]),
        ]

@router.post("/diet-recommendation")
def diet_recommendation(request: DietRequest):
    plans = generate_diet(request.goal, request.calories, request.activity_level)
    return {"diet_plans": plans}