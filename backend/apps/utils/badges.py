from datetime import datetime
from apps import models

# -------------------------
# 🏆 AWARD BADGE
# -------------------------
def award_badge(db, user_id, badge_name):
    print("🎯 Trying to award:", badge_name)

    badge = db.query(models.Badge).filter(
        models.Badge.name == badge_name
    ).first()

    if not badge:
        print("❌ Badge NOT FOUND:", badge_name)
        return

    exists = db.query(models.UserBadge).filter(
        models.UserBadge.user_id == user_id,
        models.UserBadge.badge_id == badge.id
    ).first()

    if exists:
        print("⚠️ Badge already exists")
        return

    new_badge = models.UserBadge(
        user_id=user_id,
        badge_id=badge.id
    )

    db.add(new_badge)
    db.commit()

    print("✅ Badge INSERTED:", badge_name)


# -------------------------
# 🎯 CHECK ACHIEVEMENTS
# -------------------------
def check_achievements(db, user):
    print("🔥 check_achievements called")

    total_workouts = db.query(models.Workout).filter(
        models.Workout.user_id == user.id
    ).count()

    print("👉 Total workouts:", total_workouts)

    if total_workouts >= 1:
        award_badge(db, user.id, "First Workout")
    if total_workouts >= 10:
        print("Hai")
        award_badge(db, user.id, "Next Workout")# ✅ works now

    streak = db.query(models.Streak).filter(
        models.Streak.user_id == user.id
    ).first()

    if streak:
        print("🔥 Current streak:", streak.current_streak)

        if streak.current_streak == 3:
            award_badge(db, user.id, "3-Day Streak")

        elif streak.current_streak == 7:
            award_badge(db, user.id, "7-Day Streak")

        elif streak.current_streak == 30:
            award_badge(db, user.id, "30-Day Streak")