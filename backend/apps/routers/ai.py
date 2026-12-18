from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from database import get_db
from apps.dependencies import get_current_user

# ⚠️ Adjust this import based on your workout model
from apps.models import Workout  

router = APIRouter(prefix="/ai", tags=["AI"])


@router.get("/recommendations")
def get_recommendations(db: Session = Depends(get_db), user=Depends(get_current_user)):

    # 🔍 Get user workouts
    workouts = db.query(Workout).filter(Workout.user_id == user.id).all()

    total_workouts = len(workouts)

    # 🧠 Simple AI logic
    if total_workouts == 0:
        return {
            "level": "Beginner",
            "suggestions": [
                "Push-ups (3 sets)",
                "Squats (3 sets)",
                "Walking (20 mins)"
            ]
        }

    elif total_workouts < 5:
        return {
            "level": "Intermediate",
            "suggestions": [
                "Jogging (30 mins)",
                "Plank (60 sec)",
                "Lunges (3 sets)"
            ]
        }

    else:
        return {
            "level": "Advanced",
            "suggestions": [
                "HIIT Workout",
                "Deadlifts",
                "Burpees (4 sets)"
            ]
        }