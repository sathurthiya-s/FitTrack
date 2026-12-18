from fastapi import FastAPI
from database import engine, Base
from apps.routers import user
from fastapi.middleware.cors import CORSMiddleware
from apps import models
from database import engine, Base
from apps.routers import workout
from apps.routers import progress
from apps.routers import goal
from apps.routers import report
from apps.routers import notification
from apps.routers import workout_plans
from apps.routers.exercise import router as exercise_router
from apps.routers import streaks
from apps.routers import badges
from apps.routers import dashboard
from apps.routers import meal
from apps.routers import water
from apps.routers import ai
from apps.routers import reminder
from apps.routers import google_fit
from apps.routers import diet_plan
from apps.models import Meal
from apps.routers import subscription
from apps.routers import nutritionist
from apps.routers.diet import router as diet_router  
from apps.routers.doctor import router as doctor_router






Base.metadata.create_all(bind=engine)

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(user.router, prefix="/auth")

app.include_router(workout.router)
app.include_router(progress.router)
app.include_router(goal.router)
app.include_router(report.router)
app.include_router(notification.router)
app.include_router(workout_plans.router)
app.include_router(exercise_router)
app.include_router(streaks.router)
app.include_router(badges.router)
app.include_router(dashboard.router)
app.include_router(meal.router)
app.include_router(water.router)
app.include_router(ai.router)
app.include_router(reminder.router)
app.include_router(google_fit.router)
app.include_router(diet_plan.router)
app.include_router(subscription.router)
app.include_router(nutritionist.router)


app.include_router(diet_router, prefix="/api")
app.include_router(doctor_router, prefix="/api")
@app.get("/")
def home():
    return {"message": "FitTrack API Running"}