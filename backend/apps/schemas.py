from datetime import date, datetime

from pydantic import BaseModel, Field

class UserCreate(BaseModel):
    username: str
    email: str
    password: str = Field(..., max_length=72)  # 🔥 LIMIT HERE

class UserLogin(BaseModel):
    email: str
    password: str
    
class WorkoutCreate(BaseModel):
    workout_name: str
    category: str
    duration: int
    calories_burned: int
    workout_date: str


class WorkoutOut(BaseModel):
    id: int
    workout_name: str
    category: str
    duration: int
    calories_burned: int
    workout_date: str

    class Config:
        from_attributes = True
        
class GoalCreate(BaseModel):
    goal_type: str
    target_value: int
    deadline: str

class GoalUpdate(BaseModel):
    current_value: int

class GoalOut(BaseModel):
    id: int
    goal_type: str
    target_value: int
    current_value: int
    deadline: str

    class Config:
        from_attributes = True
        
class WorkoutPlanCreate(BaseModel):
    title: str
    description: str
    scheduled_date: date

class WorkoutPlanUpdate(BaseModel):
    title: str
    description: str
    scheduled_date: date

class WorkoutPlanOut(BaseModel):
    id: int
    title: str
    description: str
    scheduled_date: date
    created_at: datetime 

    class Config:
        orm_mode = True
class ExerciseBase(BaseModel):
    name: str
    category: str
    description: str
    duration: int

class ExerciseOut(ExerciseBase):
    id: int

    class Config:
        from_attributes = True


class NotificationCreate(BaseModel):
    message: str
    
from pydantic import BaseModel

class NotificationCreate(BaseModel):
    message: str
    
class MealCreate(BaseModel):
    meal_type: str
    food_name: str
    calories: float
    protein: float
    carbs: float
    fats: float

class MealResponse(MealCreate):
    id: int
    created_at: datetime

    class Config:
        from_attributes = True
        
class WaterCreate(BaseModel):
    quantity: float

class WaterResponse(WaterCreate):
    id: int
    date: date

    class Config:
        from_attributes = True
        
class ReminderCreate(BaseModel):
    type: str
    message: str
    time: str


class ReminderOut(BaseModel):
    id: int
    type: str
    message: str
    time: str

    class Config:
        from_attributes = True