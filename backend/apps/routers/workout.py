from datetime import datetime, date, timedelta
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from database import get_db
from apps import models, schemas
from apps.dependencies import get_current_user
from apps.routers.notification import create_notification
from apps.utils.badges import check_achievements

router = APIRouter(prefix="/workouts", tags=["Workouts"])


# -------------------------
# ✅ Module 10: Streak Logic (UNCHANGED)
# -------------------------
def update_streak(user, db: Session):
    today = date.today()
    streak = db.query(models.Streak).filter(models.Streak.user_id == user.id).first()

    if not streak:
        streak = models.Streak(
            user_id=user.id,
            current_streak=1,
            longest_streak=1,
            last_workout_date=today
        )
        db.add(streak)
    else:
        if streak.last_workout_date == today - timedelta(days=1):
            streak.current_streak += 1
            if streak.current_streak > streak.longest_streak:
                streak.longest_streak = streak.current_streak
        elif streak.last_workout_date != today:
            streak.current_streak = 1

        streak.last_workout_date = today

    db.commit()


# -------------------------
# ➕ ADD WORKOUT
# -------------------------
@router.post("/")
def add_workout(
    workout: schemas.WorkoutCreate,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user)
):
    new_workout = models.Workout(
        user_id=current_user.id,
        workout_name=workout.workout_name,
        category=workout.category,
        duration=workout.duration,
        calories_burned=workout.calories_burned,
        workout_date=workout.workout_date
    )

    db.add(new_workout)
    db.commit()

    # ✅ MODULE 10 (UNCHANGED)
    update_streak(current_user, db)

    # ✅ MODULE 11 (BADGES)
    check_achievements(db, current_user)

    # 🔔 Notification
    create_notification(
        db,
        current_user.id,
        "Workout Added 💪",
        f"You completed {workout.workout_name}"
    )

    db.refresh(new_workout)
    return new_workout


# -------------------------
# 📄 GET USER WORKOUTS
# -------------------------
@router.get("/")
def get_workouts(
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user)
):
    return db.query(models.Workout).filter(
        models.Workout.user_id == current_user.id
    ).all()


# -------------------------
# ✏️ UPDATE
# -------------------------
@router.put("/{id}")
def update_workout(
    id: int,
    workout: schemas.WorkoutCreate,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user)
):
    db_workout = db.query(models.Workout).filter(
        models.Workout.id == id,
        models.Workout.user_id == current_user.id
    ).first()

    if not db_workout:
        raise HTTPException(status_code=404, detail="Workout not found")

    for key, value in workout.dict().items():
        setattr(db_workout, key, value)

    db.commit()
    return db_workout


# -------------------------
# ❌ DELETE
# -------------------------
@router.delete("/{id}")
def delete_workout(
    id: int,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user)
):
    db_workout = db.query(models.Workout).filter(
        models.Workout.id == id,
        models.Workout.user_id == current_user.id
    ).first()

    if not db_workout:
        raise HTTPException(status_code=404, detail="Workout not found")

    db.delete(db_workout)
    db.commit()

    return {"message": "Deleted successfully"}


# -------------------------
# 📊 WEEKLY PROGRESS
# -------------------------
@router.get("/progress/weekly")
def weekly_progress(
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user)
):
    today = datetime.now().date()

    workouts = db.query(models.Workout).filter(
        models.Workout.user_id == current_user.id
    ).all()

    filtered = []

    for w in workouts:
        try:
            workout_date = (
                datetime.strptime(w.workout_date, "%Y-%m-%d").date()
                if isinstance(w.workout_date, str)
                else w.workout_date
            )

            if (today - workout_date).days <= 7:
                filtered.append(w)

        except Exception as e:
            print("DATE ERROR:", e)

    return {
        "total_workouts": len(filtered),
        "total_calories": sum(w.calories_burned or 0 for w in filtered),
        "total_duration": sum(w.duration or 0 for w in filtered)
    }


# -------------------------
# 📊 MONTHLY PROGRESS
# -------------------------
@router.get("/progress/monthly")
def monthly_progress(
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user)
):
    today = datetime.now().date()

    workouts = db.query(models.Workout).filter(
        models.Workout.user_id == current_user.id
    ).all()

    filtered = []

    for w in workouts:
        try:
            workout_date = (
                datetime.strptime(w.workout_date, "%Y-%m-%d").date()
                if isinstance(w.workout_date, str)
                else w.workout_date
            )

            if (today - workout_date).days <= 30:
                filtered.append(w)

        except Exception as e:
            print("DATE ERROR:", e)

    return {
        "total_workouts": len(filtered),
        "total_calories": sum(w.calories_burned or 0 for w in filtered),
        "total_duration": sum(w.duration or 0 for w in filtered)
    }