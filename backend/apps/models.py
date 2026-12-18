from sqlalchemy import TIMESTAMP, Boolean, Column, Date, Float, ForeignKey, Integer, String, DateTime, Text, func
from datetime import datetime
from database import Base
from sqlalchemy.orm import relationship
from datetime import date




class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    username = Column(String, nullable=False)
    email = Column(String, unique=True, index=True)
    hashed_password = Column(String)
    created_at = Column(DateTime, default=datetime.utcnow)
    workout_plans = relationship("WorkoutPlan", back_populates="user", cascade="all, delete-orphan")
    streak = relationship("Streak", uselist=False, back_populates="user")  
    badges = relationship("UserBadge", back_populates="user")
class Workout(Base):
    __tablename__ = "workouts"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"))
    workout_name = Column(String)
    category = Column(String)
    duration = Column(Integer)
    calories_burned = Column(Integer)
    workout_date = Column(String)
    created_at = Column(DateTime, default=datetime.utcnow)
    
class Goal(Base):
    __tablename__ = "goals"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"))
    goal_type = Column(String)
    target_value = Column(Integer)
    current_value = Column(Integer, default=0)
    deadline = Column(String)
    created_at = Column(DateTime, default=datetime.utcnow)
    
class Notification(Base):
    __tablename__ = "notifications"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer)
    title = Column(String)
    message = Column(String)
    is_read = Column(Boolean, default=False)
    created_at = Column(DateTime, default=datetime.utcnow)
    

class WorkoutPlan(Base):
    __tablename__ = "workout_plans"
    
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    title = Column(String(255), nullable=False)
    description = Column(Text)
    scheduled_date = Column(Date, nullable=False)
    created_at = Column(TIMESTAMP, server_default="CURRENT_TIMESTAMP")
    
    # link back to User
    user = relationship("User", back_populates="workout_plans")
    
class Exercise(Base):
    __tablename__ = "exercises"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, index=True)
    category = Column(String)
    description = Column(String)
    duration = Column(Integer)
    
class Streak(Base):
    __tablename__ = "streaks"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"))
    current_streak = Column(Integer, default=0)
    longest_streak = Column(Integer, default=0)
    last_workout_date = Column(Date, nullable=True)

    user = relationship("User", back_populates="streak")
    
class Badge(Base):
    __tablename__ = "badges"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, unique=True, nullable=False)
    description = Column(String)
    icon = Column(String)  # URL or icon name

    user_badges = relationship("UserBadge", back_populates="badge")


class UserBadge(Base):
    __tablename__ = "user_badges"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"))
    badge_id = Column(Integer, ForeignKey("badges.id"))
    earned_at = Column(DateTime, default=datetime.utcnow)

    badge = relationship("Badge", back_populates="user_badges")
    user = relationship("User", back_populates="badges")
    
class Meal(Base):
    __tablename__ = "meals"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"))
    meal_type = Column(String)
    food_name = Column(String)
    calories = Column(Float)
    protein = Column(Float)
    carbs = Column(Float)
    fats = Column(Float)
    created_at = Column(DateTime, default=datetime.utcnow)
    
class WaterTracking(Base):
    __tablename__ = "water_tracking"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"))
    quantity = Column(Float)  # in ml
    date = Column(Date, default=date.today)
    
class Reminder(Base):
    __tablename__ = "reminders"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"))
    type = Column(String)  # workout / meal / water
    message = Column(String)
    time = Column(String)  # HH:MM
    
class DietPlan(Base):
    __tablename__ = "diet_plans"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String)
    description = Column(String)
    goal_type = Column(String)
    daily_calories = Column(Integer)
    duration = Column(Integer)  # days
    created_at = Column(DateTime, default=datetime.utcnow)
    
class Subscription(Base):
    __tablename__ = "subscriptions"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String)
    price = Column(Float)
    duration = Column(Integer)  # days
    features = Column(String)
    created_at = Column(DateTime, default=datetime.utcnow)


class UserSubscription(Base):
    __tablename__ = "user_subscriptions"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer)
    subscription_id = Column(Integer, ForeignKey("subscriptions.id"))
    start_date = Column(DateTime, default=datetime.utcnow)
    end_date = Column(DateTime)
    
class Nutritionist(Base):
    __tablename__ = "nutritionists"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String)
    specialization = Column(String)
    experience = Column(Integer)
    contact_info = Column(String)


class Consultation(Base):
    __tablename__ = "consultations"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer)
    nutritionist_id = Column(Integer, ForeignKey("nutritionists.id"))
    scheduled_time = Column(DateTime)
    status = Column(String, default="Booked")
    created_at = Column(DateTime, default=datetime.utcnow)
    
class Doctor(Base):
    __tablename__ = "doctors"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String)
    specialization = Column(String)
    experience = Column(Integer)
    contact_info = Column(String)
    availability_status = Column(String, default="Available")
    created_at = Column(DateTime, default=datetime.utcnow)
    
class Appointment(Base):
    __tablename__ = "appointments"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer)
    doctor_id = Column(Integer, ForeignKey("doctors.id"))
    appointment_date = Column(String)
    time_slot = Column(String)
    status = Column(String, default="PENDING")
    created_at = Column(DateTime, default=datetime.utcnow)

    
